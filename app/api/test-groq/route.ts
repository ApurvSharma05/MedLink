import { NextResponse } from "next/server";

export async function GET() {
    if (process.env.NODE_ENV === 'production') return new NextResponse(null, { status: 404 });
    try {
        const apiKey = process.env.GROQ_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: "GROQ_API_KEY not found" },
                { status: 500 }
            );
        }

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
                    messages: [
                        {
                            role: "user",
                            content: "Say hello in one word"
                        }
                    ],
                    max_tokens: 512
                })
            }
        );

        const data = await response.json();


        if (!response.ok) {
            return NextResponse.json(
                { success: false, error: "Groq request failed" },
                { status: response.status }
            );
        }

        return NextResponse.json({
            success: true,
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
            response: data,
        });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}
