"use client";

import React from "react";
import { AnalysisData } from "./InsightCards";

// We need to use dynamic import for jspdf since it's client-only
interface ExportButtonProps {
    data: AnalysisData;
    procedure: string;
    location: string;
}

export default function ExportButton({
    data,
    procedure,
    location,
}: ExportButtonProps) {
    const [isExporting, setIsExporting] = React.useState(false);

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const jsPDF = (await import("jspdf")).default;
            await import("jspdf-autotable");

            const doc = new jsPDF("p", "mm", "a4");
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 20;
            const contentWidth = pageWidth - margin * 2;
            let y = margin;

            // Helper: add new page if needed
            const checkPage = (needed: number) => {
                if (y + needed > doc.internal.pageSize.getHeight() - margin) {
                    doc.addPage();
                    y = margin;
                }
            };

            // === HEADER ===
            doc.setFillColor(10, 15, 30);
            doc.rect(0, 0, pageWidth, 45, "F");

            doc.setTextColor(59, 130, 246);
            doc.setFontSize(22);
            doc.setFont("helvetica", "bold");
            doc.text("DentalSEO Pro", margin, 18);

            doc.setTextColor(148, 163, 184);
            doc.setFontSize(9);
            doc.setFont("helvetica", "normal");
            doc.text("Reddit-Powered SEO Strategy Report", margin, 25);

            doc.setTextColor(255, 255, 255);
            doc.setFontSize(13);
            doc.setFont("helvetica", "bold");
            doc.text(`${procedure} — ${location}`, margin, 36);

            y = 55;

            // === EXECUTIVE SUMMARY ===
            if (data.summary) {
                doc.setFillColor(30, 41, 59);
                doc.roundedRect(margin, y, contentWidth, 22, 3, 3, "F");
                doc.setTextColor(147, 197, 253);
                doc.setFontSize(10);
                doc.setFont("helvetica", "bold");
                doc.text("Executive Summary", margin + 5, y + 7);
                doc.setTextColor(203, 213, 225);
                doc.setFontSize(8);
                doc.setFont("helvetica", "normal");
                const summaryLines = doc.splitTextToSize(
                    data.summary,
                    contentWidth - 10
                );
                doc.text(summaryLines, margin + 5, y + 14);
                y += 30;
            }

            // === SECTION 1: PATIENT'S VOICE ===
            checkPage(30);
            doc.setTextColor(168, 85, 247);
            doc.setFontSize(13);
            doc.setFont("helvetica", "bold");
            doc.text("The Patient's Voice", margin, y);
            y += 3;
            doc.setDrawColor(168, 85, 247);
            doc.setLineWidth(0.5);
            doc.line(margin, y, margin + 40, y);
            y += 7;

            data.patientVoice.forEach((item) => {
                checkPage(20);
                doc.setTextColor(226, 232, 240);
                doc.setFontSize(9);
                doc.setFont("helvetica", "italic");
                const quoteLines = doc.splitTextToSize(
                    `"${item.quote}"`,
                    contentWidth - 10
                );
                doc.text(quoteLines, margin + 5, y);
                y += quoteLines.length * 4 + 1;

                doc.setTextColor(148, 163, 184);
                doc.setFontSize(7);
                doc.setFont("helvetica", "normal");
                doc.text(
                    `${item.context} · Sentiment: ${item.sentiment}`,
                    margin + 5,
                    y
                );
                y += 7;
            });

            y += 5;

            // === SECTION 2: SEO KEYWORDS ===
            checkPage(30);
            doc.setTextColor(20, 184, 166);
            doc.setFontSize(13);
            doc.setFont("helvetica", "bold");
            doc.text("The SEO Angle", margin, y);
            y += 3;
            doc.setDrawColor(20, 184, 166);
            doc.line(margin, y, margin + 30, y);
            y += 5;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (doc as any).autoTable({
                startY: y,
                margin: { left: margin, right: margin },
                head: [["Keyword", "Intent", "Volume", "Related Phrase"]],
                body: data.seoAngle.map((item) => [
                    item.keyword,
                    item.searchIntent,
                    item.volume,
                    item.relatedPhrase,
                ]),
                styles: {
                    fillColor: [15, 23, 42],
                    textColor: [203, 213, 225],
                    fontSize: 8,
                    cellPadding: 3,
                },
                headStyles: {
                    fillColor: [30, 41, 59],
                    textColor: [20, 184, 166],
                    fontSize: 8,
                    fontStyle: "bold",
                },
                alternateRowStyles: { fillColor: [20, 30, 50] },
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            y = (doc as any).lastAutoTable.finalY + 12;

            // === SECTION 3: STRATEGY ===
            checkPage(30);
            doc.setTextColor(245, 158, 11);
            doc.setFontSize(13);
            doc.setFont("helvetica", "bold");
            doc.text("The Strategy", margin, y);
            y += 3;
            doc.setDrawColor(245, 158, 11);
            doc.line(margin, y, margin + 28, y);
            y += 7;

            data.strategy.forEach((item, i) => {
                checkPage(30);
                doc.setFillColor(30, 41, 59);
                doc.roundedRect(margin, y, contentWidth, 28, 2, 2, "F");

                doc.setTextColor(252, 211, 77);
                doc.setFontSize(9);
                doc.setFont("helvetica", "bold");
                doc.text(`${i + 1}. ${item.title}`, margin + 5, y + 6);

                doc.setTextColor(148, 163, 184);
                doc.setFontSize(7);
                doc.setFont("helvetica", "normal");
                const descLines = doc.splitTextToSize(
                    item.description,
                    contentWidth - 10
                );
                doc.text(descLines.slice(0, 3), margin + 5, y + 12);

                doc.setTextColor(20, 184, 166);
                doc.text(`Target: ${item.targetKeyword}`, margin + 5, y + 23);

                doc.setTextColor(148, 163, 184);
                doc.text(
                    `Type: ${item.type} · Pain Point: ${item.patientPainPoint}`,
                    margin + 5 + contentWidth * 0.35,
                    y + 23
                );

                y += 33;
            });

            // === FOOTER ===
            const pageCount = doc.getNumberOfPages();
            for (let p = 1; p <= pageCount; p++) {
                doc.setPage(p);
                doc.setFillColor(10, 15, 30);
                doc.rect(
                    0,
                    doc.internal.pageSize.getHeight() - 12,
                    pageWidth,
                    12,
                    "F"
                );
                doc.setTextColor(100, 116, 139);
                doc.setFontSize(7);
                doc.text(
                    `Generated by DentalSEO Pro · ${new Date().toLocaleDateString()} · Page ${p} of ${pageCount}`,
                    pageWidth / 2,
                    doc.internal.pageSize.getHeight() - 5,
                    { align: "center" }
                );
            }

            // Save
            const filename = `seo-strategy-${procedure
                .toLowerCase()
                .replace(/\s+/g, "-")}-${location
                    .toLowerCase()
                    .replace(/\s+/g, "-")}.pdf`;
            doc.save(filename);
        } catch (error) {
            console.error("PDF export error:", error);
            alert("Failed to export PDF. Check the console for details.");
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-6 pb-12">
            <button
                onClick={handleExport}
                disabled={isExporting}
                className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:border-blue-500/30 hover:shadow-blue-500/20 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isExporting ? (
                    <>
                        <svg
                            className="h-4 w-4 animate-spin"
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
                        Generating PDF...
                    </>
                ) : (
                    <>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
                        >
                            <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                            <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                        </svg>
                        Export Strategy as PDF
                    </>
                )}
            </button>
        </div>
    );
}
