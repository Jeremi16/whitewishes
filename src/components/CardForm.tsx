"use client"

import { useCardContext } from "@/context/CardContext"
import { TEMPLATES } from "./CardPreview"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { User, Heart, Sparkles, MessageSquareHeart, Palette, Send, Link as LinkIcon, LogIn } from "lucide-react"
import { useSession, signIn } from "next-auth/react"

export function CardForm() {
    const { data, updateData } = useCardContext()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isGenerating, setIsGenerating] = useState(false)
    const { data: session } = useSession()
    const router = useRouter()

    const handleGenerateStub = async () => {
        setIsGenerating(true)
        try {
            const res = await fetch("/api/ai", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sender: data.senderName,
                    receiver: data.receiverName,
                    relation: data.relation,
                    tone: data.tone
                })
            })

            if (!res.ok) throw new Error("AI Generation failed")

            const result = await res.json()
            if (result.message) {
                updateData({ message: result.message })
            }
        } catch (error) {
            console.error(error)
            alert("Gagal membuat pesan otomatis. Silakan coba lagi atau isi manual.")
        } finally {
            setIsGenerating(false)
        }
    }

    const handleSave = async () => {
        setIsSubmitting(true)
        try {
            const res = await fetch("/api/cards", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            const result = await res.json()

            if (!res.ok) {
                throw new Error(result.error || "Gagal menyimpan")
            }

            if (result.slug) {
                router.push(`/card/${result.slug}`)
            }
        } catch (error: any) {
            console.error(error)
            alert(error.message || "Terjadi kesalahan saat menyimpan kartu.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="space-y-7 bg-white p-0 md:p-2 w-full font-sans">

            {/* Login nudge banner for unauthenticated users */}
            {!session && (
                <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#1E78FF]/10 flex items-center justify-center shrink-0">
                            <LogIn className="w-4 h-4 text-[#1E78FF]" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-800">Login untuk fitur eksklusif</p>
                            <p className="text-xs text-slate-500">URL kustom & histori kartu Anda tersimpan</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => signIn("google")}
                        className="shrink-0 text-xs font-bold bg-[#1E78FF] text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200/50"
                    >
                        Login
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block group">
                    <span className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Dari (Pengirim)
                    </span>
                    <input
                        type="text"
                        value={data.senderName}
                        onChange={e => updateData({ senderName: e.target.value })}
                        className="block w-full max-w-full rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] focus:shadow-[inset_0_0_0_2px_#1E78FF] text-sm p-4 bg-slate-50/50 text-slate-900 placeholder-slate-400 outline-none transition-all"
                        placeholder="Nama Anda"
                    />
                </label>

                <label className="block group">
                    <span className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <Heart className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Untuk (Penerima)
                    </span>
                    <input
                        type="text"
                        value={data.receiverName}
                        onChange={e => updateData({ receiverName: e.target.value })}
                        className="block w-full max-w-full rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] focus:shadow-[inset_0_0_0_2px_#1E78FF] text-sm p-4 bg-slate-50/50 text-slate-900 placeholder-slate-400 outline-none transition-all"
                        placeholder="Nama Panggilan / Nama Lengkap"
                    />
                </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block group">
                    <span className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Hubungan
                    </span>
                    <div className="relative">
                        <CustomSelect
                            value={data.relation}
                            onChange={val => updateData({ relation: val })}
                            options={["Pasangan", "Teman", "Gebetan", "Keluarga"]}
                        />
                    </div>
                </label>

                <label className="block group z-[40]">
                    <span className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <MessageSquareHeart className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Gaya Bahasa
                    </span>
                    <div className="relative">
                        <CustomSelect
                            value={data.tone}
                            onChange={val => updateData({ tone: val })}
                            options={["Romantis", "Lucu", "Tulus", "Kasual"]}
                        />
                    </div>
                </label>
            </div>

            <label className="block group">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <MessageSquareHeart className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Pesan Ucapan
                    </span>
                    <button
                        type="button"
                        onClick={handleGenerateStub}
                        disabled={isGenerating}
                        className="text-[11px] text-[#1E78FF] hover:bg-blue-100 font-bold uppercase tracking-wider bg-blue-50 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? <><Sparkles className="w-3 h-3 animate-spin" /> Menulis...</> : <><Sparkles className="w-3 h-3" /> Tulis Otomatis (AI)</>}
                    </button>
                </div>
                <textarea
                    value={data.message}
                    onChange={e => updateData({ message: e.target.value })}
                    rows={4}
                    className="block w-full max-w-full rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] focus:shadow-[inset_0_0_0_2px_#1E78FF] text-sm p-4 bg-slate-50/50 text-slate-900 placeholder-slate-400 outline-none transition-all min-h-[140px] resize-y"
                    placeholder="Tuliskan ucapan menyentuh hati Anda di sini..."
                />
            </label>

            <label className="block group">
                <span className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-slate-400 group-focus-within:text-[#1E78FF] transition-colors" /> Tautan Kustom (Opsional)
                </span>
                {session ? (
                    <div className="flex items-center gap-2 w-full rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] focus-within:shadow-[inset_0_0_0_2px_#1E78FF] text-sm p-4 bg-slate-50/50 text-slate-900 transition-all">
                        <span className="text-slate-400 font-medium">wixwishes.com/card/</span>
                        <input
                            type="text"
                            value={data.customSlug || ""}
                            onChange={e => updateData({ customSlug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
                            className="bg-transparent border-none outline-none w-full text-slate-900 placeholder-slate-400 font-bold"
                            placeholder="nama-kamu"
                        />
                    </div>
                ) : (
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 w-full rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] text-sm p-4 bg-slate-100/50 text-slate-900 transition-all opacity-70">
                            <span className="text-slate-400 font-medium">wixwishes.com/card/</span>
                            <input
                                type="text"
                                disabled
                                className="bg-transparent border-none outline-none w-full text-slate-400 placeholder-slate-400 cursor-not-allowed font-bold"
                                placeholder="..."
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => signIn("google")}
                            className="text-xs font-bold flex items-center gap-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 active:scale-95 py-2 px-3 rounded-lg w-max transition-all cursor-pointer"
                        >
                            <LogIn className="w-3.5 h-3.5" /> Login untuk membuat URL kustom
                        </button>
                    </div>
                )}
            </label>

            <label className="block w-full pt-2">
                <span className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-slate-400" /> Gaya Templat Visual
                </span>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 w-full">
                    {TEMPLATES.map(t => (
                        <button
                            key={t}
                            onClick={() => updateData({ template: t })}
                            type="button"
                            className={cn(
                                "flex items-center justify-center p-3.5 text-[13px] rounded-2xl transition-all w-full leading-tight font-bold",
                                data.template === t
                                    ? "bg-[#1E78FF] text-white shadow-lg shadow-blue-200/50 scale-[1.02]"
                                    : "bg-white shadow-[inset_0_0_0_1px_#E2E8F0] text-slate-600 hover:bg-slate-50 hover:shadow-[inset_0_0_0_1px_#CBD5E1]"
                            )}
                        >
                            <span className="text-center">{t.replace("Minimalist White", "Minimalist\nWhite")}</span>
                        </button>
                    ))}
                </div>
            </label>

            <button
                type="button"
                onClick={handleSave}
                disabled={isSubmitting || !data.senderName || !data.receiverName || !data.message}
                className="mt-8 w-full flex items-center justify-center gap-2 py-4 px-6 border border-transparent rounded-2xl shadow-xl shadow-blue-200/50 text-base font-bold text-white bg-slate-900 hover:bg-[#1E78FF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E78FF] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
                {isSubmitting ? (
                    <span className="flex items-center gap-2"><Sparkles className="w-5 h-5 animate-pulse" /> Memproses...</span>
                ) : (
                    <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Simpan & Bagikan Kartu</span>
                )}
            </button>
        </div>
    )
}

function CustomSelect({ value, options, onChange }: { value: string, options: string[], onChange: (val: string) => void }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className="relative w-full">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                className="block w-full text-left rounded-2xl border-none shadow-[inset_0_0_0_1px_#E2E8F0] focus:shadow-[inset_0_0_0_2px_#1E78FF] text-sm p-4 bg-slate-50/50 text-slate-900 outline-none transition-all flex items-center justify-between"
            >
                {value || "Pilih..."}
                <svg className={cn("h-4 w-4 text-slate-500 transition-transform", isOpen ? "rotate-180" : "")} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden origin-top animate-in fade-in zoom-in-95 duration-200">
                    <div className="py-2">
                        {options.map((opt) => (
                            <button
                                key={opt}
                                type="button"
                                onClick={() => { onChange(opt); setIsOpen(false); }}
                                className={cn(
                                    "w-full text-left px-4 py-2.5 text-sm transition-colors",
                                    value === opt ? "bg-blue-50 text-[#1E78FF] font-bold" : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                                )}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ")
}
