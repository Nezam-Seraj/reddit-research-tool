"use client";

import React from "react";

export default function Header() {
    return (
        <header className="relative z-10 w-full border-b border-white/[0.06] bg-[rgba(10,15,30,0.8)] backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 shadow-lg shadow-blue-500/20">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-5 w-5 text-white"
                        >
                            <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 014.653-2.52.75.75 0 00-.65-1.352 56.129 56.129 0 00-4.78 2.589 1.858 1.858 0 00-.859 1.228 49.803 49.803 0 00-4.634-1.527.75.75 0 01-.231-1.337A60.653 60.653 0 0111.7 2.805z" />
                            <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.877 47.877 0 00-8.104-4.342.75.75 0 01-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 016 13.18v1.27a1.5 1.5 0 00-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.661a6.729 6.729 0 00.551-1.608 1.5 1.5 0 00.14-2.67v-.645a48.549 48.549 0 013.44 1.668 2.25 2.25 0 002.12 0z" />
                            <path d="M4.462 19.462c.42-.419.753-.89 1-1.394.453.213.902.434 1.347.661a6.743 6.743 0 01-1.286 1.794.75.75 0 11-1.06-1.06z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-white">
                            Dental<span className="text-blue-400">SEO</span>{" "}
                            <span className="font-light text-slate-400">Pro</span>
                        </h1>
                        <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
                            Reddit-Powered Strategy
                        </p>
                    </div>
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                        Gemini 2.5 Pro
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                            <path fillRule="evenodd" d="M9.674 2.075a.75.75 0 01.652 0l7.25 3.5A.75.75 0 0117.25 7h-1.19l.238 1.5a.75.75 0 01-.738.885H4.44a.75.75 0 01-.738-.886L3.94 7H2.75a.75.75 0 01-.326-1.425l7.25-3.5zM2.5 12.75a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v3.5H2.5v-3.5zm4.5 0a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v3.5H7v-3.5zm4.5 0a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v3.5h-3v-3.5zm4.5 0a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v3.5H16v-3.5z" clipRule="evenodd" />
                        </svg>
                        Google Search
                    </span>
                </div>
            </div>
        </header>
    );
}
