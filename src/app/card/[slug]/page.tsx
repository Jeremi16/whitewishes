"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { CardData } from "@/context/CardContext"
import Link from "next/link"
import { Copy, Share2, CornerRightUp } from "lucide-react"

import SweetPinkTemplate from "@/components/templates/SweetPinkTemplate"
import ElegantGoldTemplate from "@/components/templates/ElegantGoldTemplate"
import MinimalistWhiteTemplate from "@/components/templates/MinimalistWhiteTemplate"
import SkyBlueTemplate from "@/components/templates/SkyBlueTemplate"
import LavenderDreamsTemplate from "@/components/templates/LavenderDreamsTemplate"
import MidnightSparkleTemplate from "@/components/templates/MidnightSparkleTemplate"
import SunsetGlowTemplate from "@/components/templates/SunsetGlowTemplate"
import EmeraldEnvyTemplate from "@/components/templates/EmeraldEnvyTemplate"
import RubyRomanceTemplate from "@/components/templates/RubyRomanceTemplate"

export default function PublicCardPage() {
    const params = useParams()
    const slug = params.slug as string
    const [data, setData] = useState<CardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        async function fetchCard() {
            if (!slug) return
            try {
                const res = await fetch(`/api/cards/${slug}`)
                if (res.ok) {
                    const json = await res.json()
                    setData(json)
                }
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchCard()
    }, [slug])

    const handleCopy = () => {
        const url = window.location.href
        navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
                <h1 className="text-2xl font-bold text-gray-900">Kartu tidak ditemukan</h1>
                <p className="mt-2 text-gray-500">Kartu yang Anda cari tidak ada atau telah dihapus.</p>
                <Link href="/" className="mt-6 text-indigo-600 hover:text-indigo-800 font-medium">
                    ← Kembali ke Beranda
                </Link>
            </div>
        )
    }

    const renderTemplate = () => {
        switch (data.template) {
            case "Sweet Pink": return <SweetPinkTemplate data={data} />
            case "Elegant Gold": return <ElegantGoldTemplate data={data} />
            case "Minimalist White": return <MinimalistWhiteTemplate data={data} />
            case "Sky Blue": return <SkyBlueTemplate data={data} />
            case "Lavender Dreams": return <LavenderDreamsTemplate data={data} />
            case "Midnight Sparkle": return <MidnightSparkleTemplate data={data} />
            case "Sunset Glow": return <SunsetGlowTemplate data={data} />
            case "Emerald Envy": return <EmeraldEnvyTemplate data={data} />
            case "Ruby Romance": return <RubyRomanceTemplate data={data} />
            default: return <SweetPinkTemplate data={data} />
        }
    }

    return (
        <div className="min-h-screen w-full relative @container">
            {/* The full-screen immersive template */}
            {renderTemplate()}

            {/* Floating Action Menu for Visitors */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-3 rounded-full shadow-lg border border-white/50 text-slate-800 hover:scale-105 transition font-medium text-sm"
                >
                    {copied ? <span className="text-green-600">Tersemat!</span> : <><Share2 className="w-4 h-4" /> Salin Tautan</>}
                </button>

                <Link
                    href="/create"
                    className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:scale-105 transition font-bold text-sm"
                >
                    <CornerRightUp className="w-4 h-4" /> Buat Kartumu
                </Link>
            </div>
        </div>
    )
}
