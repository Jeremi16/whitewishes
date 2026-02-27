"use client"

import { useState } from "react"
import { CardProvider, useCardContext } from "@/context/CardContext"
import { CardForm } from "@/components/CardForm"
import { CardPreview, ViewMode } from "@/components/CardPreview"
import { SessionProvider } from "next-auth/react"
import { Monitor, Smartphone, Tablet } from "lucide-react"
import Footer from "@/components/Footer"

function CardPreviewConsumer({ mode }: { mode: ViewMode }) {
    const { data } = useCardContext()
    return <CardPreview data={data} mode={mode} />
}

export default function CreatePage() {
    const [viewMode, setViewMode] = useState<ViewMode>("mobile")

    return (
        <SessionProvider>
            <CardProvider>
                <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
                                Buat Ucapan White Day Anda
                            </h1>
                            <p className="mt-4 text-lg text-gray-500">
                                Sesuaikan kartu Anda, pilih templat, dan dapatkan tautan untuk dibagikan secara instan.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Left Side: Form */}
                                <div className="p-8 lg:p-10 bg-white lg:col-span-5">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6">Beri Detail Teks</h2>
                                    <CardForm />
                                </div>

                                {/* Right Side: Live Preview */}
                                <div className="p-8 lg:p-10 bg-[#FAFAFA] border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col items-center justify-start min-h-[600px] lg:col-span-7">
                                    <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
                                        <div className="flex items-center gap-3">
                                            <h2 className="text-xl font-bold text-gray-900">Pratinjau Langsung</h2>
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-700">
                                                Waktu Nyata
                                            </span>
                                        </div>

                                        {/* View Toggles */}
                                        <div className="flex items-center bg-gray-200/50 p-1 rounded-full border border-slate-200">
                                            <button
                                                onClick={() => setViewMode("mobile")}
                                                className={`p-2 rounded-full transition-all duration-200 ${viewMode === "mobile" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
                                                title="Tampilan Ponsel"
                                            >
                                                <Smartphone className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => setViewMode("tablet")}
                                                className={`p-2 rounded-full transition-all duration-200 ${viewMode === "tablet" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
                                                title="Tampilan Tablet"
                                            >
                                                <Tablet className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => setViewMode("desktop")}
                                                className={`p-2 rounded-full transition-all duration-200 ${viewMode === "desktop" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
                                                title="Tampilan Komputer"
                                            >
                                                <Monitor className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex-1 w-full flex items-center justify-center relative min-h-[500px]">
                                        <CardPreviewConsumer mode={viewMode} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </CardProvider>
        </SessionProvider>
    )
}
