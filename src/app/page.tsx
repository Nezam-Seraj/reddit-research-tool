"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import SearchForm from "@/components/SearchForm";
import InsightCards, { AnalysisData } from "@/components/InsightCards";
import ExportButton from "@/components/ExportButton";
import LoadingSkeleton from "@/components/LoadingSkeleton";

export default function Home() {
  const [data, setData] = useState<AnalysisData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState({ procedure: "", location: "" });

  const handleAnalyze = async (procedure: string, location: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);
    setLastQuery({ procedure, location });

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ procedure, location }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const result: AnalysisData = await response.json();
      setData(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <Header />
      <SearchForm onSubmit={handleAnalyze} isLoading={isLoading} />

      {/* Error State */}
      {error && (
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-8">
          <div className="animate-fade-in rounded-2xl border border-rose-500/20 bg-rose-500/10 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 text-rose-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-rose-300">
                  Analysis Failed
                </h3>
                <p className="mt-1 text-sm text-rose-200/80">{error}</p>
                <p className="mt-2 text-xs text-rose-300/60">
                  Make sure your GEMINI_API_KEY is set in the .env.local file
                  and try again.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && <LoadingSkeleton />}

      {/* Results */}
      {data && !isLoading && (
        <>
          <InsightCards data={data} />
          <ExportButton
            data={data}
            procedure={lastQuery.procedure}
            location={lastQuery.location}
          />
        </>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.04] py-6 text-center">
        <p className="text-xs text-slate-600">
          Powered by{" "}
          <span className="font-medium text-slate-500">Gemini 2.5 Pro</span>{" "}
          with Google Search grounding ·{" "}
          <span className="text-slate-600">
            DentalSEO Pro © {new Date().getFullYear()}
          </span>
        </p>
      </footer>
    </div>
  );
}
