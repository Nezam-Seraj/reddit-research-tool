"use client";

import React from "react";

export interface PatientVoiceItem {
    quote: string;
    context: string;
    sentiment: "positive" | "negative" | "neutral" | "anxious";
}

export interface SeoAngleItem {
    keyword: string;
    searchIntent: "informational" | "commercial" | "transactional";
    volume: "high" | "medium" | "low";
    relatedPhrase: string;
}

export interface StrategyItem {
    title: string;
    type: string;
    description: string;
    targetKeyword: string;
    patientPainPoint: string;
}

export interface AnalysisData {
    patientVoice: PatientVoiceItem[];
    seoAngle: SeoAngleItem[];
    strategy: StrategyItem[];
    summary: string;
}

interface InsightCardsProps {
    data: AnalysisData;
}

const sentimentConfig: Record<
    string,
    { color: string; bg: string; border: string; label: string }
> = {
    positive: {
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        label: "Positive",
    },
    negative: {
        color: "text-rose-400",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20",
        label: "Negative",
    },
    neutral: {
        color: "text-slate-400",
        bg: "bg-slate-500/10",
        border: "border-slate-500/20",
        label: "Neutral",
    },
    anxious: {
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        label: "Anxious",
    },
};

const intentConfig: Record<string, { color: string; bg: string }> = {
    informational: { color: "text-sky-400", bg: "bg-sky-500/10" },
    commercial: { color: "text-amber-400", bg: "bg-amber-500/10" },
    transactional: { color: "text-emerald-400", bg: "bg-emerald-500/10" },
};

const volumeConfig: Record<string, { dots: number; color: string }> = {
    high: { dots: 3, color: "bg-emerald-400" },
    medium: { dots: 2, color: "bg-amber-400" },
    low: { dots: 1, color: "bg-slate-400" },
};

const typeIcons: Record<string, string> = {
    "blog post": "📝",
    "FAQ page": "❓",
    "landing page": "🎯",
    "video script": "🎬",
    "social media series": "📱",
};

export default function InsightCards({ data }: InsightCardsProps) {
    return (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16">
            {/* Summary Banner */}
            {data.summary && (
                <div className="animate-fade-in-up mb-8 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-teal-500/10 p-5">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/20">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4 text-blue-400"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-blue-300">
                                Executive Summary
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-300">
                                {data.summary}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Three Column Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Column 1: Patient's Voice */}
                <div className="animate-fade-in-up stagger-1">
                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4 text-purple-400"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902 1.168.188 2.352.327 3.55.414.28.02.521.18.642.413l1.713 3.293a.75.75 0 001.33 0l1.713-3.293a.783.783 0 01.642-.413 41.102 41.102 0 003.55-.414c1.437-.231 2.43-1.49 2.43-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0010 2z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">
                                The Patient&apos;s Voice
                            </h3>
                            <p className="text-xs text-slate-500">
                                Real phrases from Reddit
                            </p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {data.patientVoice.map((item, i) => {
                            const sent =
                                sentimentConfig[item.sentiment] || sentimentConfig.neutral;
                            return (
                                <div
                                    key={i}
                                    className="glass-card group p-4"
                                    style={{ animationDelay: `${i * 0.08}s` }}
                                >
                                    <blockquote className="mb-2 border-l-2 border-purple-500/40 pl-3 text-sm italic leading-relaxed text-slate-200">
                                        &ldquo;{item.quote}&rdquo;
                                    </blockquote>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-slate-500">{item.context}</p>
                                        <span
                                            className={`inline-flex items-center rounded-full ${sent.bg} ${sent.border} border px-2 py-0.5 text-[10px] font-medium ${sent.color}`}
                                        >
                                            {sent.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Column 2: SEO Angle */}
                <div className="animate-fade-in-up stagger-2">
                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4 text-teal-400"
                            >
                                <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z" />
                                <path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">The SEO Angle</h3>
                            <p className="text-xs text-slate-500">High-intent keywords</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {data.seoAngle.map((item, i) => {
                            const intent =
                                intentConfig[item.searchIntent] || intentConfig.informational;
                            const vol = volumeConfig[item.volume] || volumeConfig.low;
                            return (
                                <div
                                    key={i}
                                    className="glass-card group p-4"
                                    style={{ animationDelay: `${i * 0.08}s` }}
                                >
                                    <div className="mb-2 flex items-start justify-between gap-2">
                                        <p className="text-sm font-semibold text-teal-300">
                                            {item.keyword}
                                        </p>
                                        <span
                                            className={`shrink-0 inline-flex items-center rounded-full ${intent.bg} px-2 py-0.5 text-[10px] font-medium ${intent.color}`}
                                        >
                                            {item.searchIntent}
                                        </span>
                                    </div>
                                    <p className="mb-2 text-xs text-slate-400">
                                        Maps to: &ldquo;{item.relatedPhrase}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[10px] text-slate-500">Volume:</span>
                                        <div className="flex gap-0.5">
                                            {[1, 2, 3].map((d) => (
                                                <span
                                                    key={d}
                                                    className={`h-1.5 w-1.5 rounded-full ${d <= vol.dots ? vol.color : "bg-slate-700"
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-[10px] text-slate-500 capitalize">
                                            {item.volume}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Column 3: The Strategy */}
                <div className="animate-fade-in-up stagger-3">
                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="h-4 w-4 text-amber-400"
                            >
                                <path d="M10 1a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 1zM5.05 3.05a.75.75 0 011.06 0l1.062 1.06a.75.75 0 11-1.061 1.061l-1.06-1.06a.75.75 0 010-1.06zm9.9 0a.75.75 0 010 1.06l-1.06 1.061a.75.75 0 01-1.061-1.06l1.06-1.061a.75.75 0 011.061 0zM10 7a3 3 0 100 6 3 3 0 000-6zm-6.25 3a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm12 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM5.05 16.95a.75.75 0 011.06-1.06l1.062 1.06a.75.75 0 01-1.061 1.061l-1.06-1.06zm9.9 0a.75.75 0 01-1.06-1.06l1.06-1.061a.75.75 0 011.061 1.06l-1.06 1.061zM10 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 15z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">The Strategy</h3>
                            <p className="text-xs text-slate-500">Content recommendations</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {data.strategy.map((item, i) => (
                            <div
                                key={i}
                                className="glass-card group p-4"
                                style={{ animationDelay: `${i * 0.08}s` }}
                            >
                                <div className="mb-2 flex items-start gap-2">
                                    <span className="mt-0.5 text-lg">
                                        {typeIcons[item.type] || "📄"}
                                    </span>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-amber-300 leading-snug">
                                            {item.title}
                                        </h4>
                                        <span className="mt-1 inline-block rounded-md bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-400">
                                            {item.type}
                                        </span>
                                    </div>
                                </div>
                                <p className="mb-3 text-xs leading-relaxed text-slate-400">
                                    {item.description}
                                </p>
                                <div className="space-y-1 border-t border-white/[0.06] pt-2">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] text-slate-500">
                                            Target KW:
                                        </span>
                                        <span className="rounded bg-teal-500/10 px-1.5 py-0.5 text-[10px] font-medium text-teal-400">
                                            {item.targetKeyword}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] text-slate-500">
                                            Pain Point:
                                        </span>
                                        <span className="text-[10px] text-slate-400">
                                            {item.patientPainPoint}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
