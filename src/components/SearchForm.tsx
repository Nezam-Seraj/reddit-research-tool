"use client";

import React, { useState } from "react";

interface SearchFormProps {
    onSubmit: (procedure: string, location: string) => void;
    isLoading: boolean;
}

export default function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
    const [procedure, setProcedure] = useState("");
    const [location, setLocation] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (procedure.trim() && location.trim()) {
            onSubmit(procedure.trim(), location.trim());
        }
    };

    const suggestions = [
        { proc: "Dental Implants", loc: "Toronto" },
        { proc: "Invisalign", loc: "New York" },
        { proc: "Teeth Whitening", loc: "Los Angeles" },
        { proc: "Root Canal", loc: "Chicago" },
    ];

    return (
        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-12 pb-8">
            {/* Hero Text */}
            <div className="mb-10 text-center">
                <h2 className="gradient-text mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Decode Patient Intent
                </h2>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-400">
                    Enter a dental procedure and target location. Our AI scans Reddit
                    conversations to uncover what patients{" "}
                    <em className="text-slate-300">really</em> say — then maps it to
                    SEO-ready content strategies.
                </p>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="glass-card p-6">
                <div className="flex flex-col gap-4 sm:flex-row">
                    {/* Procedure Input */}
                    <div className="relative flex-1">
                        <label
                            htmlFor="procedure"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                            Dental Procedure
                        </label>
                        <div className="relative">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <input
                                id="procedure"
                                type="text"
                                value={procedure}
                                onChange={(e) => setProcedure(e.target.value)}
                                placeholder="e.g., Dental Implants, Invisalign..."
                                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Location Input */}
                    <div className="relative flex-1">
                        <label
                            htmlFor="location"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                        >
                            Target Location
                        </label>
                        <div className="relative">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <input
                                id="location"
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="e.g., Toronto, New York..."
                                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex items-end">
                        <button
                            type="submit"
                            disabled={isLoading || !procedure.trim() || !location.trim()}
                            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:w-auto"
                        >
                            <span
                                className={`flex items-center justify-center gap-2 transition-all ${isLoading ? "opacity-0" : "opacity-100"
                                    }`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="h-4 w-4 transition-transform group-hover:rotate-12"
                                >
                                    <path d="M15.98 1.804a1 1 0 00-1.96 0l-.24 1.192a1 1 0 01-.784.785l-1.192.238a1 1 0 000 1.962l1.192.238a1 1 0 01.785.785l.238 1.192a1 1 0 001.962 0l.238-1.192a1 1 0 01.785-.785l1.192-.238a1 1 0 000-1.962l-1.192-.238a1 1 0 01-.785-.785l-.238-1.192zM6.949 5.684a1 1 0 00-1.898 0l-.683 2.051a1 1 0 01-.633.633l-2.051.683a1 1 0 000 1.898l2.051.684a1 1 0 01.633.632l.683 2.051a1 1 0 001.898 0l.683-2.051a1 1 0 01.633-.633l2.051-.683a1 1 0 000-1.898l-2.051-.683a1 1 0 01-.633-.633L6.95 5.684zM13.949 13.684a1 1 0 00-1.898 0l-.184.551a1 1 0 01-.632.633l-.551.183a1 1 0 000 1.898l.551.183a1 1 0 01.633.633l.183.551a1 1 0 001.898 0l.184-.551a1 1 0 01.632-.633l.551-.183a1 1 0 000-1.898l-.551-.184a1 1 0 01-.633-.632l-.183-.551z" />
                                </svg>
                                Analyze
                            </span>
                            {isLoading && (
                                <span className="absolute inset-0 flex items-center justify-center">
                                    <svg
                                        className="h-5 w-5 animate-spin text-white"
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
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Quick Suggestions */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-500">Try:</span>
                    {suggestions.map((s, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => {
                                setProcedure(s.proc);
                                setLocation(s.loc);
                            }}
                            className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1 text-xs text-slate-400 transition-all hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-300"
                            disabled={isLoading}
                        >
                            {s.proc} · {s.loc}
                        </button>
                    ))}
                </div>
            </form>
        </div>
    );
}
