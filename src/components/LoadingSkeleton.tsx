"use client";

import React from "react";

export default function LoadingSkeleton() {
    return (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16">
            {/* Summary Skeleton */}
            <div className="mb-8 rounded-2xl border border-blue-500/10 bg-blue-500/5 p-5">
                <div className="flex items-start gap-3">
                    <div className="shimmer h-8 w-8 shrink-0 rounded-lg" />
                    <div className="flex-1 space-y-2">
                        <div className="shimmer h-4 w-32 rounded" />
                        <div className="shimmer h-3 w-full rounded" />
                        <div className="shimmer h-3 w-3/4 rounded" />
                    </div>
                </div>
            </div>

            {/* Three Column Skeleton Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {[
                    { color: "purple", title: "The Patient's Voice" },
                    { color: "teal", title: "The SEO Angle" },
                    { color: "amber", title: "The Strategy" },
                ].map((col, colIdx) => (
                    <div key={colIdx}>
                        {/* Column Header */}
                        <div className="mb-4 flex items-center gap-2">
                            <div className="shimmer h-8 w-8 rounded-lg" />
                            <div className="space-y-1">
                                <div className="shimmer h-4 w-36 rounded" />
                                <div className="shimmer h-2.5 w-24 rounded" />
                            </div>
                        </div>

                        {/* Card Skeletons */}
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.02] p-4"
                                    style={{ animationDelay: `${(colIdx * 4 + i) * 0.05}s` }}
                                >
                                    <div className="space-y-2">
                                        <div className="shimmer h-3.5 w-full rounded" />
                                        <div className="shimmer h-3 w-4/5 rounded" />
                                        <div className="shimmer h-3 w-2/3 rounded" />
                                        <div className="flex gap-2 pt-1">
                                            <div className="shimmer h-5 w-16 rounded-full" />
                                            <div className="shimmer h-5 w-12 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Loading Message */}
            <div className="mt-10 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                    <svg
                        className="h-5 w-5 animate-spin text-blue-400"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                    </svg>
                    <span className="text-sm font-medium text-slate-400">
                        Scanning Reddit with Gemini AI...
                    </span>
                </div>
                <p className="text-xs text-slate-500">
                    This may take 15-30 seconds as we search and analyze real threads
                </p>
            </div>
        </div>
    );
}
