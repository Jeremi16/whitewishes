"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavLinks() {
    const pathname = usePathname()

    return (
        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Link
                href="/#about"
                className={`hover:text-[#1E78FF] transition ${pathname === '/' ? 'text-[#1E78FF]' : ''}`}
            >
                TENTANG
            </Link>
            <Link
                href="/templates"
                className={`hover:text-[#1E78FF] transition ${pathname === '/templates' ? 'text-[#1E78FF]' : ''}`}
            >
                TEMPLATE
            </Link>
            <Link
                href="/features"
                className={`hover:text-[#1E78FF] transition ${pathname === '/features' ? 'text-[#1E78FF]' : ''}`}
            >
                FITUR
            </Link>
            <Link
                href="/contact"
                className={`hover:text-[#1E78FF] transition ${pathname === '/contact' ? 'text-[#1E78FF]' : ''}`}
            >
                KONTAK
            </Link>
        </div>
    )
}
