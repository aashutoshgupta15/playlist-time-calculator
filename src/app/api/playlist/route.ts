import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'Playlist URL is required' }, { status: 400 });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Server configuration error: Missing YOUTUBE_API_KEY environment variable. Please add it to your .env.local file.' }, { status: 500 });
  }

  try {
    let playlistId = url;
    if (url.includes('list=')) {
      playlistId = new URL(url).searchParams.get('list') || url;
    }

    let nextPageToken = '';
    let videoItems: any[] = [];
    let title = '';
    let author = '';
    let thumbnail = '';

    // 1. Get playlist details
    const plRes = await fetch(`https://www.googleapis.com/youtube/v3/playlists?part=snippet&id=${playlistId}&key=${apiKey}`);
    const plData = await plRes.json();
    if (plData.error) throw new Error(plData.error.message || 'Invalid API Key or Playlist ID');
    if (!plData.items || plData.items.length === 0) throw new Error('Playlist not found. Make sure it is public.');
    
    title = plData.items[0].snippet.title;
    author = plData.items[0].snippet.channelTitle;
    thumbnail = plData.items[0].snippet.thumbnails.maxres?.url || plData.items[0].snippet.thumbnails.high?.url || '';

    // 2. Paginate through items
    do {
      const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlistId}&key=${apiKey}${nextPageToken ? `&pageToken=${nextPageToken}` : ''}`);
      const itemData = await res.json();
      if (itemData.error) throw new Error(itemData.error.message);
      
      const items = itemData.items.map((item: any) => ({
        id: item.contentDetails.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.default?.url || '',
        durationSeconds: 0 // Will populate in step 3
      }));
      
      videoItems = [...videoItems, ...items];
      nextPageToken = itemData.nextPageToken || '';
    } while (nextPageToken);

    // Filter out Private/Deleted videos which have no valid data sometimes
    videoItems = videoItems.filter(v => v.title !== 'Private video' && v.title !== 'Deleted video');

    // 3. Get total durations
    const parseDuration = (duration: string) => {
      const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
      if (!match) return 0;
      const hours = parseInt(match[1]) || 0;
      const minutes = parseInt(match[2]) || 0;
      const seconds = parseInt(match[3]) || 0;
      return hours * 3600 + minutes * 60 + seconds;
    };

    const chunks = [];
    for (let i = 0; i < videoItems.length; i += 50) {
      chunks.push(videoItems.slice(i, i + 50));
    }

    let totalSeconds = 0;

    for (const chunk of chunks) {
      if (chunk.length === 0) continue;
      const ids = chunk.map(v => v.id).join(',');
      const vRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${ids}&key=${apiKey}`);
      const vData = await vRes.json();
      if (vData.error) throw new Error(vData.error.message);

      vData.items.forEach((video: any) => {
        const matchingItem = videoItems.find(v => v.id === video.id);
        if (matchingItem) {
          const duration = parseDuration(video.contentDetails.duration);
          matchingItem.durationSeconds = duration;
          totalSeconds += duration;
        }
      });
    }

    return NextResponse.json({
      title,
      author,
      videoCount: videoItems.length,
      totalSeconds,
      thumbnail,
      videos: videoItems
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch playlist data.' }, { status: 500 });
  }
}
