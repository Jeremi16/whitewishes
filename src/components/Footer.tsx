import Link from "next/link"
import { Heart, Github, Twitter, Instagram } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 mt-20 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-tight mb-4 text-slate-900">
                            <Heart className="w-6 h-6 text-[#1E78FF] fill-[#1E78FF]" />
                            <span>WIXWISHES</span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                            Platform digital terbaik untuk mengirimkan kartu ucapan Hari White Day atau momen spesial lainnya kepada orang tersayang. Mudah, cantik, dan penuh makna.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Navigasi</h3>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-slate-500 hover:text-[#1E78FF] text-sm transition-colors">Beranda</Link></li>
                            <li><Link href="/create" className="text-slate-500 hover:text-[#1E78FF] text-sm transition-colors">Buat Kartu</Link></li>
                            <li><Link href="/gallery" className="text-slate-500 hover:text-[#1E78FF] text-sm transition-colors">Galeri Template</Link></li>
                            <li><Link href="/#about" className="text-slate-500 hover:text-[#1E78FF] text-sm transition-colors">Tentang White Day</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Sosial Media</h3>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#1E78FF] hover:text-white transition-all">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#1E78FF] hover:text-white transition-all">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#1E78FF] hover:text-white transition-all">
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-400 text-sm">
                        &copy; {new Date().getFullYear()} WixWishes. Seluruh hak cipta dilindungi.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">Syarat & Ketentuan</Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">Kebijakan Privasi</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
