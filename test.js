const ytpl = require('ytpl');

async function test() {
  try {
    const playlistId = 'PL4cUxeGkcC9gvCE-T10KjO1q1XF_RkM1K';
    const pl = await ytpl(playlistId, { limit: Infinity });
    console.log(pl ? 'Success: ' + pl.title : 'Failed: No playlist');
  } catch (err) {
    console.error('Error:', err);
  }
}

test();
