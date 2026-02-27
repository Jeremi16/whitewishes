import Link from "next/link"
import { ArrowRight, Play, Heart } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default async function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20 scroll-smooth">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="relative w-full rounded-[40px] overflow-hidden bg-[#FAFAFA] min-h-[560px] flex items-center shadow-sm border border-slate-100">
          {/* Background Image Setup */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1512224583808-8e6d2a7bc77f?q=80&w=2670&auto=format&fit=crop"
              alt="White Day Gift"
              className="w-full h-full object-cover mix-blend-overlay opacity-80"
            />
            {/* Gradient Overlay for text readability (soft white/blue overlay) */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
          </div>

          <div className="relative z-10 w-full md:w-[65%] p-12 md:p-20">
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold tracking-widest text-[#1E78FF] uppercase flex items-center gap-3">
                <span className="w-6 h-px bg-[#1E78FF]"></span> BALASAN MANIS UNTUK YANG TERSAYANG
              </span>
              <h1 className="text-5xl md:text-[64px] font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Rayakan Cinta<br />Di Momen<br />White Day!
              </h1>

              <div className="flex items-center gap-5 mt-4">
                <Link href="/create" className="bg-[#1E78FF] text-white px-8 py-4 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200/50">
                  Buat Ucapan Spesial
                </Link>
                <Link href="#about" className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Floating Know More Card */}
          <div className="hidden md:flex absolute bottom-12 right-12 z-10 bg-white/90 backdrop-blur-md p-5 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white flex-col gap-3 min-w-[260px]">
            <div className="flex items-center justify-between px-1">
              <span className="font-bold text-sm tracking-wide text-slate-800">Eksklusif</span>
              <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                <Heart className="w-3 h-3 text-[#1E78FF] fill-[#1E78FF]" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2624&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1518192161663-5a0235e5b6ce?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1496304851264-c8548ca728d5?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="text-[10px] text-slate-500 font-medium">
                <strong className="text-slate-800 block text-xs">Desain Estetik</strong>
                Berikan Kesan Indah <br />Pada Hari Bahagia
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What is White Day Section */}
      <div id="about" className="max-w-7xl mx-auto px-8 py-12 text-center relative mt-8">
        <div className="inline-block bg-sky-100 text-sky-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          Sekilas Tentang
        </div>
        <h2 className="text-3xl md:text-[40px] font-extrabold mb-8 text-slate-900 tracking-tight">Apa Itu White Day?</h2>
        <div className="max-w-4xl mx-auto text-slate-600 text-lg md:text-xl leading-relaxed space-y-6">
          <p>
            Dirayakan tepat satu bulan setelah Hari Valentine pada tanggal 14 Maret, <strong>White Day</strong> adalah momen dimana mereka yang telah menerima cokelat atau simpati di Hari Valentine dapat membalas budi dan menunjukkan rasa terima kasih mereka kembali.
          </p>
          <p>
            Berawal dari tradisi di Jepang, Taiwan, dan Korea Selatan, kini esensi White Day telah dirayakan oleh siapapun sebagai sebuah selebrasi manis tentang kasih sayang timbal balik. Lewat <span className="font-bold text-[#1E78FF]">WIXWISHES</span>, kami menjembatani momen tersebut agar Anda bisa menyampaikan perasaan secara leluasa kapanpun melalui pengalaman kartu ucapan digital yang tiada duanya.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
