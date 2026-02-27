import { ArrowRight, Sparkles } from "lucide-react"
import Navbar from "@/components/Navbar"
import Link from "next/link"

export default function TemplatesPage() {
    return (
        <div className="min-h-screen bg-[#FAFAFA] text-slate-800 font-sans pb-24 scroll-smooth">
            <Navbar />

            {/* Header Section */}
            <div className="max-w-7xl mx-auto px-8 mt-16 md:mt-24 mb-16 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-100 text-xs font-semibold tracking-widest uppercase text-slate-400 mb-6 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    Koleksi Spesial
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">Katalog Template</h2>
                <p className="text-slate-500 text-base max-w-lg mx-auto font-medium">Ungkapkan ketulusan hati Anda melalui ragam pilihan desain eksklusif perayaan White Day yang indah dan memukau.</p>
            </div>

            {/* Grid Section */}
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            id: "sweet-pink",
                            name: "Sweet Pink",
                            desc: "Nuansa romantis dengan sentuhan merah muda yang lembut dan manis.",
                            tag: "Romansa",
                            img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2624&auto=format&fit=crop",
                        },
                        {
                            id: "elegant-gold",
                            name: "Elegant Gold",
                            desc: "Kemewahan premium dengan estetika warna emas yang elegan.",
                            tag: "Premium",
                            img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=2574&auto=format&fit=crop",
                        },
                        {
                            id: "minimalist-white",
                            name: "Minimalist White",
                            desc: "Desain bersih nan modern. Fokus pada pesan murni dari hati ke hati.",
                            tag: "Minimalis",
                            img: "https://images.unsplash.com/photo-1516962080544-eac695c935d1?q=80&w=2574&auto=format&fit=crop",
                        },
                        {
                            id: "sky-blue",
                            name: "Sky Blue",
                            desc: "Ketenangan awan biru yang memberikan kesan ramah dan damai.",
                            tag: "Kasual",
                            img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2673&auto=format&fit=crop",
                        },
                        {
                            id: "lavender-dreams",
                            name: "Lavender Dreams",
                            desc: "Sentuhan magis warna lavender untuk kesan estetik nan menawan.",
                            tag: "Estetik",
                            img: "https://images.unsplash.com/photo-1496304851264-c8548ca728d5?q=80&w=2670&auto=format&fit=crop",
                        },
                        {
                            id: "midnight-sparkle",
                            name: "Midnight Sparkle",
                            desc: "Misterius dan menawan dengan kerlap-kerlip cahaya layaknya bintang.",
                            tag: "Mewah",
                            img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2670&auto=format&fit=crop",
                        },
                    ].map((item, i) => (
                        <Link href="/create" key={i} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100/50 shadow-[0_2px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300">
                            <div className="w-full h-60 relative overflow-hidden bg-slate-50">
                                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-800 shadow-sm">
                                    {item.tag}
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="font-bold text-xl text-slate-900 mb-2 leading-tight">{item.name}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">{item.desc}</p>
                                <div className="flex items-center text-xs font-bold text-[#1E78FF] uppercase tracking-wider group-hover:gap-3 gap-2 transition-all">
                                    PILIH TEMPLATE <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* CTA Section minimal */}
            <div className="max-w-3xl mx-auto px-8 mt-24 text-center">
                <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col items-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">Siap Menyampaikan Pesan Anda?</h3>
                    <p className="text-slate-500 mb-8 max-w-md">Kustomisasi ucapan spesial Anda dengan template indah yang disediakan. 100% gratis.</p>
                    <Link href="/create" className="bg-slate-900 text-white px-8 py-4 rounded-full text-sm font-bold hover:bg-slate-800 transition-colors shadow-lg">
                        Mulai Buat Sekarang
                    </Link>
                </div>
            </div>

        </div>
    )
}
