'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

type SavedCourse = {
  title: string;
  author: string;
  thumbnail: string;
  videoCount: number;
  totalSeconds: number;
  timestamp: number;
  completedIds: Record<string, boolean>;
};

export default function Profile() {
  const [courses, setCourses] = useState<SavedCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedCourses: SavedCourse[] = [];
    for (let i = 0; i < localStorage.length; i++) {
       const key = localStorage.key(i);
       if (key && key.startsWith('yt_meta_')) {
          try {
             const meta = JSON.parse(localStorage.getItem(key) || '{}');
             const progressKey = `yt_progress_${meta.title}`;
             const completedIds = JSON.parse(localStorage.getItem(progressKey) || '{}');
             loadedCourses.push({ ...meta, completedIds });
          } catch(e) {}
       }
    }
    loadedCourses.sort((a,b) => b.timestamp - a.timestamp);
    setCourses(loadedCourses);
    setLoading(false);
  }, []);

  const formatTime = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const clearAllData = () => {
    if(!confirm("Are you sure you want to clear all your saved courses and progress?")) return;
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('yt_meta_') || key.startsWith('yt_progress_'))) {
           keysToRemove.push(key);
        }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
    setCourses([]);
  };

  if(loading) return null;

  let globalTotalStatsTime = 0;
  let globalCompletedVideos = 0;
  let globalTotalVideos = 0;

  courses.forEach(c => {
     globalTotalStatsTime += c.totalSeconds;
     globalTotalVideos += c.videoCount;
     const compCount = Object.values(c.completedIds).filter(Boolean).length;
     globalCompletedVideos += compCount;
  });
  
  const globalCompletionPct = globalTotalVideos === 0 ? 0 : Math.round((globalCompletedVideos / globalTotalVideos) * 100);

  return (
    <>
      <header className="sticky top-0 w-full z-40 bg-[#131313] shadow-none border-b border-outline-variant/5">
        <div className="flex items-center justify-between px-6 py-4 w-full">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined text-[#ffffff]" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            <h1 className="text-xl font-bold tracking-tighter text-[#ffffff]">CourseTime</h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg hover:bg-[#393939] transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined text-on-surface-variant">home</span>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="max-w-3xl mx-auto px-6 pt-12 pb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-[2.75rem] font-bold tracking-tight text-primary leading-tight mb-2">My Profile</h2>
            <p className="text-on-surface-variant text-base md:text-lg max-w-lg">Your global study analytics and tracked courses.</p>
          </div>
          {courses.length > 0 && <button onClick={clearAllData} className="px-4 py-2 bg-error-container text-on-error-container text-sm font-semibold rounded-lg hover:bg-error/30 transition-colors w-fit">Clear All Data</button>}
        </div>

        {/* Global Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-primary mb-2 text-3xl">library_books</span>
            <h4 className="text-on-surface-variant text-sm uppercase tracking-wider mb-1 font-medium">Courses Configured</h4>
            <span className="text-3xl font-bold text-primary">{courses.length}</span>
          </div>
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-primary mb-2 text-3xl">task_alt</span>
            <h4 className="text-on-surface-variant text-sm uppercase tracking-wider mb-1 font-medium">Global Completion</h4>
            <span className="text-3xl font-bold text-primary">{globalCompletionPct}% <span className="text-sm font-normal text-on-surface-variant ml-1">({globalCompletedVideos} vids)</span></span>
          </div>
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-primary mb-2 text-3xl">schedule</span>
            <h4 className="text-on-surface-variant text-sm uppercase tracking-wider mb-1 font-medium">Total Commited Time</h4>
            <span className="text-3xl font-bold text-primary">{formatTime(globalTotalStatsTime)}</span>
          </div>
        </div>

        <h3 className="font-bold text-2xl text-primary mb-6">Tracked Playlists</h3>
        {courses.length === 0 ? (
           <div className="text-center p-12 border border-outline-variant/10 rounded-2xl bg-surface-container-low">
             <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-4">folder_off</span>
             <h4 className="text-xl font-bold text-on-surface mb-2">No courses tracked yet!</h4>
             <p className="text-on-surface-variant mb-6">Calculate a playlist on the home dashboard to start tracking your progress automatically.</p>
             <Link href="/" className="px-6 py-3 bg-primary text-on-primary font-bold rounded-xl inline-flex items-center gap-2 hover:bg-primary/90 transition-colors">Go to Calculator</Link>
           </div>
        ) : (
           <div className="space-y-4">
             {courses.map((course, idx) => {
               const completedCount = Object.values(course.completedIds).filter(Boolean).length;
               const pct = course.videoCount === 0 ? 0 : Math.round((completedCount / course.videoCount) * 100);
               return (
                 <div key={idx} className="group p-5 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors border border-outline-variant/5">
                   <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
                     <div className="flex items-center gap-4">
                       <img src={course.thumbnail} className="w-16 h-12 object-cover rounded-lg bg-surface-container-highest" alt="" />
                       <div>
                         <h4 className="font-medium text-lg text-on-surface">{course.title}</h4>
                         <p className="text-sm text-on-surface-variant">{course.videoCount} Videos • Total {formatTime(course.totalSeconds)}</p>
                       </div>
                     </div>
                     <div className="w-full md:w-48">
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-on-surface-variant">{completedCount} / {course.videoCount} watched</span>
                          <span className="text-primary">{pct}%</span>
                        </div>
                        <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                           <div className="h-full bg-primary rounded-full transition-all duration-500" style={{width: `${pct}%`}}></div>
                        </div>
                     </div>
                   </div>
                 </div>
               )
             })}
           </div>
        )}
      </main>
    </>
  );
}
