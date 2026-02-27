import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(
    req: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params

        if (!slug) {
            return NextResponse.json({ error: "Missing slug" }, { status: 400 })
        }

        const card = await db.card.findUnique({
            where: { slug }
        })

        if (!card) {
            return NextResponse.json({ error: "Card not found" }, { status: 404 })
        }

        return NextResponse.json(card)
    } catch (error) {
        console.error("[GET /api/cards/[slug]]", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
