import { signIn, signOut } from "@/auth"

export function SignIn({ className }: { className?: string }) {
    return (
        <form
            action={async () => {
                "use server"
                await signIn("google")
            }}
        >
            <button type="submit" className={className || "bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition"}>
                Sign In
            </button>
        </form>
    )
}

export function SignOut({ className }: { className?: string }) {
    return (
        <form
            action={async () => {
                "use server"
                await signOut()
            }}
        >
            <button type="submit" className={className || "bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition"}>
                Sign Out
            </button>
        </form>
    )
}
