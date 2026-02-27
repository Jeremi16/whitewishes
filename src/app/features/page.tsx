import { ArrowRight, Sparkles, Send } from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/Navbar"

export default function FeaturesPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20 scroll-smooth">
            <Navbar />
            <div className="max-w-7xl mx-auto px-8 py-20 text-center">
                <h2 className="text-3xl font-bold mb-3">Berbagi Kasih Jadi Lebih Mudah!</h2>
                <p className="text-slate-500 text-sm max-w-[500px] mx-auto mb-16 leading-relaxed">
                    Mengekspresikan perasaan adalah cara yang indah untuk terhubung. Jelajahi berbagai template dan mulai buat momen tak terlupakan sekarang juga.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    {/* Left Card */}
                    <div className="bg-white p-10 rounded-[40px] flex flex-col justify-end min-h-[360px] shadow-sm border border-slate-100 relative overflow-hidden text-[#1E78FF] hover:bg-slate-50 hover:cursor-pointer transition-colors group">
                        <div className="absolute top-10 left-10 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shadow-sm">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#1E78FF]"></div>
                        </div>
                        <h3 className="font-bold text-2xl mb-2 text-slate-800">Pilih<br />Template Anda</h3>
                        <div className="w-10 h-10 mt-4 border border-blue-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </div>

                    {/* Center Card (Highlighted Blue) */}
                    <div className="bg-[#1E78FF] text-white p-10 rounded-[40px] flex flex-col relative overflow-hidden shadow-2xl shadow-blue-200/50 min-h-[400px] transform md:-translate-y-6">
                        <div className="flex justify-between items-start mb-auto">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            {/* Top right circular image cutout */}
                            <div className="w-36 h-36 rounded-full overflow-hidden bg-white/10 absolute -top-6 -right-6 border-4 border-[#1E78FF] shadow-inner">
                                <img src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <h3 className="font-bold text-[26px] mb-4 mt-20 leading-tight">Tulis Sebuah<br />Ketulusan</h3>
                        <p className="text-sm text-blue-100 mb-8 leading-relaxed max-w-[200px]">
                            Menuliskan ketulusan hati Anda, dan biarkan kartu digital yang indah menyampaikan kehangatannya.
                        </p>
                        <Link href="/create" className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition mt-auto">
                            PELAJARI LEBIH LANJUT <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Right Card */}
                    <div className="bg-white p-10 rounded-[40px] flex flex-col justify-end min-h-[360px] shadow-sm border border-slate-100 relative overflow-hidden text-[#1E78FF] hover:bg-slate-50 hover:cursor-pointer transition-colors group">
                        <div className="absolute top-10 left-10 w-12 h-12 bg-[#F8FAFC] rounded-2xl flex items-center justify-center border border-slate-100">
                            <Send className="w-5 h-5 text-slate-400" />
                        </div>
                        <h3 className="font-bold text-2xl mb-2 text-slate-800">Bagikan<br />Kepada Si Dia</h3>
                        <div className="w-10 h-10 mt-4 border border-blue-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
