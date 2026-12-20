import { NextResponse } from "next/server";

export async function GET() {
    // Only allow in development for security
    if (process.env.NODE_ENV === 'production') {
        return NextResponse.json({ error: "Not available in production" }, { status: 403 });
    }

    // Next.js automatically loads .env.local
    const groqKey = process.env.GROQ_API_KEY;

    return NextResponse.json({
        hasGroqKey: !!groqKey,
    });
}

