import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { nanoid } from "nanoid"
import { auth } from "@/auth"

export async function POST(req: Request) {
    try {
        const session = await auth()
        // Uncomment the next lines to restrict creation to logged-in users only
        /*
        if (!session || !session.user) {
          return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
        */

        const body = await req.json()
        const { senderName, receiverName, relation, tone, message, template, customSlug } = body

        if (!senderName || !receiverName || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
        }

        let slug = nanoid(10) // Generate an unique 10-char string

        // Handle custom slug
        if (customSlug) {
            if (!session?.user) {
                return NextResponse.json({ error: "Anda harus login untuk menggunakan URL kustom" }, { status: 401 })
            }

            // Format constraint check (only alphanumeric and hyphens, 3-50 chars)
            const slugRegex = /^[a-z0-9-]+$/
            if (!slugRegex.test(customSlug) || customSlug.length < 3 || customSlug.length > 50) {
                return NextResponse.json({ error: "URL hanya boleh berisi huruf, angka, dan strip (3-50 karakter)" }, { status: 400 })
            }

            // Check availability
            const existingCheck = await db.card.findUnique({ where: { slug: customSlug } })
            if (existingCheck) {
                return NextResponse.json({ error: "URL tersebut sudah digunakan, pilih yang lain" }, { status: 400 })
            }

            slug = customSlug
        }

        const card = await db.card.create({
            data: {
                slug,
                senderName,
                receiverName,
                relation: relation || "Partner",
                tone: tone || "Romantic",
                message,
                template: template || "Sweet Pink",
                userId: session?.user?.id || null,
            }
        })

        return NextResponse.json({ success: true, slug: card.slug })
    } catch (error) {
        console.error("[POST /api/cards]", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
