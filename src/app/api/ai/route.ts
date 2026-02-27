import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { sender, receiver, relation, tone } = await req.json();

        // Build the prompt for the AI
        const prompt = `Buatkan sebuah pesan singkat dan menyentuh hati untuk kartu ucapan digital Hari White Day dari ${sender || "seseorang"} kepada ${receiver || "seseorang"}. Hubungan mereka adalah ${relation || "teman"}. Gaya bahasanya harus ${tone || "tulus"}. Pesan harus dibuat dalam bahasa Indonesia yang baik, natural, dan modern, maksimal 2-4 kalimat saja. JANGAN menggunakan hashtag, emoji, atau teks placeholder.`;

        // Function to call Sumopod API (Fallback via Seed)
        const callSumopod = async () => {
            const sumopodKey = process.env.SUMOPOD_API_KEY;
            if (!sumopodKey) {
                console.log("No Sumopod API key found.");
                throw new Error("Missing Sumopod API key");
            }

            console.log("Trying Sumopod Fallback...");
            const res = await fetch("https://ai.sumopod.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${sumopodKey}`
                },
                body: JSON.stringify({
                    model: "seed-2-0-mini-free", // using seed model as requested
                    messages: [{ role: "user", content: prompt }]
                })
            });

            if (!res.ok) {
                const err = await res.text();
                throw new Error(`Sumopod (Seed) failed: ${err}`);
            }

            const json = await res.json();
            return json.choices[0].message.content.trim();
        };

        const openRouterKey = process.env.OPENROUTER_API_KEY;

        // If OPENROUTER_API_KEY is defined, try it first
        if (openRouterKey) {
            try {
                const openRouterRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${openRouterKey}`,
                        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
                        "X-Title": "White Day Wishes"
                    },
                    body: JSON.stringify({
                        model: "arcee-ai/trinity-large-preview:free", // using trinity model as requested
                        messages: [{ role: "user", content: prompt }]
                    })
                });

                if (openRouterRes.ok) {
                    const json = await openRouterRes.json();
                    return NextResponse.json({ message: json.choices[0].message.content.trim() });
                } else {
                    console.log("OpenRouter error:", await openRouterRes.text());
                    // Fall through to Sumopod
                }
            } catch (error) {
                console.error("OpenRouter fetch error:", error);
                // Fall through to Sumopod
            }
        } else {
            console.log("No OpenRouter API key found. Defaulting to Sumopod fallback.");
        }

        // Use Fallback
        const fallbackMessage = await callSumopod();
        return NextResponse.json({ message: fallbackMessage });

    } catch (error: any) {
        console.error("AI Generation Error:", error);
        return NextResponse.json(
            { error: "Failed to generate message from any AI provider." },
            { status: 500 }
        );
    }
}
