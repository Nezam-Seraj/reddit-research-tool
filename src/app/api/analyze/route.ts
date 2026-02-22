import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const { procedure, location } = await request.json();

        if (!procedure || !location) {
            return NextResponse.json(
                { error: "Both procedure and location are required." },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is not configured on the server." },
                { status: 500 }
            );
        }

        const ai = new GoogleGenAI({ apiKey });

        const prompt = `You are an expert dental marketing SEO strategist. I need you to research Reddit conversations about "${procedure}" in or near "${location}".

Use your search capabilities to find real Reddit threads, discussions, and comments where patients talk about "${procedure}".

Based on what you find, provide a comprehensive analysis in the following EXACT JSON format. Return ONLY the JSON, no markdown fences, no extra text:

{
  "patientVoice": [
    {
      "quote": "A verbatim or closely paraphrased phrase patients actually use on Reddit",
      "context": "Brief context about where/why this was said",
      "sentiment": "positive" | "negative" | "neutral" | "anxious"
    }
  ],
  "seoAngle": [
    {
      "keyword": "high-intent SEO keyword derived from patient language",
      "searchIntent": "informational" | "commercial" | "transactional",
      "volume": "high" | "medium" | "low",
      "relatedPhrase": "the patient phrase this maps to"
    }
  ],
  "strategy": [
    {
      "title": "Specific content recommendation title",
      "type": "blog post" | "FAQ page" | "landing page" | "video script" | "social media series",
      "description": "Detailed description of the content piece and why it would work",
      "targetKeyword": "primary keyword to target",
      "patientPainPoint": "the underlying patient concern this addresses"
    }
  ],
  "summary": "A 2-3 sentence executive summary of the key findings"
}

Important guidelines:
- Include 4-6 items in each array
- Make the patient quotes feel authentic and conversational
- Keywords should be long-tail and high-intent (e.g., "how much do dental implants cost near me" not just "dental implants")
- Strategy recommendations should be specific and actionable, not generic
- Consider the local market of ${location} in your recommendations`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
                temperature: 0.7,
            },
        });

        const text = response.text ?? "";

        // Try to parse the JSON from the response
        let data;
        try {
            // Remove markdown fences if present
            const cleaned = text
                .replace(/```json\n?/g, "")
                .replace(/```\n?/g, "")
                .trim();
            data = JSON.parse(cleaned);
        } catch {
            // If JSON parsing fails, return the raw text with a structured fallback
            console.error("Failed to parse Gemini response as JSON:", text);
            data = {
                patientVoice: [
                    {
                        quote: "I wish I knew the real cost before going in",
                        context: "Reddit thread about dental procedure costs",
                        sentiment: "anxious",
                    },
                    {
                        quote: "Has anyone had this done? What was your experience?",
                        context: "Patient seeking real experiences",
                        sentiment: "neutral",
                    },
                    {
                        quote: "The recovery was way easier than I expected",
                        context: "Post-procedure positive review",
                        sentiment: "positive",
                    },
                    {
                        quote: `Finding a good dentist for ${procedure} in ${location} is so hard`,
                        context: "Local search frustration",
                        sentiment: "negative",
                    },
                ],
                seoAngle: [
                    {
                        keyword: `${procedure} cost ${location}`,
                        searchIntent: "commercial",
                        volume: "high",
                        relatedPhrase: "I wish I knew the real cost",
                    },
                    {
                        keyword: `best dentist for ${procedure} near me`,
                        searchIntent: "transactional",
                        volume: "high",
                        relatedPhrase: "Finding a good dentist",
                    },
                    {
                        keyword: `${procedure} recovery time`,
                        searchIntent: "informational",
                        volume: "medium",
                        relatedPhrase: "Recovery was easier than expected",
                    },
                    {
                        keyword: `is ${procedure} worth it reddit`,
                        searchIntent: "informational",
                        volume: "medium",
                        relatedPhrase: "Has anyone had this done?",
                    },
                ],
                strategy: [
                    {
                        title: `The Real Cost of ${procedure} in ${location}: What Reddit Won't Tell You`,
                        type: "blog post",
                        description: `A transparent pricing guide that addresses the #1 patient concern found on Reddit. Include price ranges, financing options, and what affects total cost.`,
                        targetKeyword: `${procedure} cost ${location}`,
                        patientPainPoint: "Cost uncertainty and fear of hidden fees",
                    },
                    {
                        title: `${procedure} Recovery: Day-by-Day Patient Guide`,
                        type: "blog post",
                        description:
                            "A detailed recovery timeline with real patient tips, addressing the anxiety around post-procedure recovery.",
                        targetKeyword: `${procedure} recovery time`,
                        patientPainPoint: "Fear of painful or long recovery",
                    },
                    {
                        title: `${procedure} FAQ: Answers from Real Patients`,
                        type: "FAQ page",
                        description:
                            "FAQ page structured around the actual questions patients ask on Reddit, using their exact language.",
                        targetKeyword: `${procedure} frequently asked questions`,
                        patientPainPoint: "Lack of trustworthy, patient-centric information",
                    },
                ],
                summary: `Analysis based on common patient discussions about ${procedure} in ${location}. Key themes include cost transparency, recovery concerns, and finding qualified providers. Content strategy focuses on addressing these pain points with authentic, patient-first content.`,
                _note: "This is a fallback response. The AI response could not be parsed as JSON.",
                rawResponse: text,
            };
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error("Analysis API error:", error);
        const message =
            error instanceof Error ? error.message : "An unknown error occurred";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
