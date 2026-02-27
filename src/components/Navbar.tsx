import Link from "next/link"
import { auth } from "@/auth"
import { SignIn, SignOut } from "@/components/auth-components"
import { Heart } from "lucide-react"
import { NavLinks } from "@/components/NavLinks"

export default async function Navbar() {
    const session = await auth()

    return (
        <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
            <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-tight">
                <Heart className="w-6 h-6 text-[#1E78FF] fill-[#1E78FF]" />
                <span>WIXWISHES</span>
            </Link>
            <NavLinks />
            <div className="flex items-center gap-4">
                {session?.user ? (
                    <div className="flex items-center gap-3 bg-white pl-2 pr-4 py-1.5 rounded-full shadow-sm border border-slate-200">
                        {session.user.image ? (
                            <img src={session.user.image} alt="Avatar" className="w-7 h-7 rounded-full" />
                        ) : (
                            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">
                                {session.user.name?.charAt(0) || "U"}
                            </div>
                        )}
                        <SignOut className="text-xs font-bold text-slate-600 hover:text-black transition" />
                    </div>
                ) : (
                    <SignIn />
                )}
            </div>
        </nav>
    )
}
