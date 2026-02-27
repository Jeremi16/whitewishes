import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/Navbar"

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20 scroll-smooth">
            <Navbar />
            <div className="max-w-7xl mx-auto px-8 py-10 mb-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Image (Vertical aspect ratio) */}
                    <div className="w-full lg:w-1/3 aspect-[3/4] rounded-[48px] overflow-hidden drop-shadow-xl shadow-black/5 select-none relative">
                        <img src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2669&auto=format&fit=crop" alt="Happy vibes" className="w-full h-full object-cover" />
                        {/* Small floating badge */}
                        <div className="absolute bottom-8 left-8 bg-white/80 backdrop-blur-md rounded-2xl p-3 shadow-lg flex items-center gap-3 pr-5">
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-xl">🥳</div>
                            <div>
                                <div className="text-xs font-bold text-slate-800">10rb+ Pengguna</div>
                                <div className="text-[10px] text-slate-500 font-medium tracking-wide">Ucapan terkirim</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Text Content */}
                    <div className="w-full lg:w-2/3 flex flex-col relative top-0 lg:-top-6">
                        <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 mb-4">
                            <h2 className="text-4xl sm:text-5xl md:text-[68px] font-extrabold leading-[1.05] text-slate-900 tracking-tight">
                                UNGKAPKAN<br />PERASAAN<br />KEPADANYA
                            </h2>
                            <div className="hidden md:block w-[150px]">
                                <p className="text-[11px] text-slate-500 mt-3 font-medium leading-relaxed">
                                    Berbagi kebahagiaan adalah sebuah keajaiban yang dapat mempererat suatu ikatan dengan kenangan baru yang tak terlupakan.
                                </p>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500 max-w-sm mt-2 font-medium">
                            Mengirimkan pesan manis merupakan bahasa cinta yang paling personal dan mendalam untuk Anda sampaikan di momen spesial ini.
                        </p>

                        {/* Soft Blue Banner (instead of 20% OFF) */}
                        <div className="mt-14 bg-[#EAF3FA] w-full rounded-[32px] flex flex-col sm:flex-row sm:items-center justify-between px-8 py-6 border border-[#D5E8F7]">
                            <div className="flex items-center gap-5 mb-4 sm:mb-0">
                                <span className="text-[#1E78FF] text-[28px] font-black tracking-tight">100% GRATIS</span>
                                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-widest w-24 leading-[1.4]">SELAMANYA<br />UNTUK SEMUA</span>
                            </div>
                            <Link href="/create" className="font-bold text-slate-900 flex items-center gap-2 hover:text-[#1E78FF] transition text-sm">
                                Buat Kartu Sekarang <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
