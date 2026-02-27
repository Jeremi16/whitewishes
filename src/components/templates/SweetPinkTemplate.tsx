"use client"

import { CardData } from "@/context/CardContext"
import { Heart } from "lucide-react"

export default function SweetPinkTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans @container">
            {/* Floating background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute opacity-10 blur-xl animate-[float_10s_ease-in-out_infinite]"
                        style={{
                            left: `${(i * 37) % 100}%`,
                            top: `${(i * 19) % 100}%`,
                            animationDelay: `${(i * 13) % 5}s`,
                            transform: `scale(${((i * 7) % 2) + 1})`
                        }}
                    >
                        🌸
                    </div>
                ))}
            </div>

            <div className="relative z-10 max-w-2xl w-full text-center space-y-12 animate-[appear_1s_ease-out_forwards]">
                <div className="flex justify-center mb-8 animate-[bounce_2s_infinite]">
                    <Heart className="w-16 h-16 text-rose-500 fill-rose-500 drop-shadow-lg" />
                </div>

                <div className="space-y-4">
                    <p className="text-rose-500 font-bold tracking-widest uppercase text-sm">For My Sweet</p>
                    <h1 className="text-4xl @sm:text-5xl @md:text-7xl font-extrabold text-rose-900 drop-shadow-sm break-words px-4">
                        {data.receiverName}
                    </h1>
                </div>

                <div className="mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent rounded-full" />

                <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 @md:p-12 shadow-xl border border-white/50 relative mx-4 @sm:mx-0">
                    <p className="text-xl @md:text-2xl text-rose-800 leading-relaxed whitespace-pre-wrap font-medium">
                        "{data.message}"
                    </p>
                </div>

                <div className="space-y-4 pt-8">
                    <p className="text-rose-500 font-bold tracking-widest uppercase text-sm">With love,</p>
                    <h2 className="text-3xl @md:text-4xl font-bold text-rose-800 signature-font">
                        {data.senderName}
                    </h2>
                </div>
            </div>

            <style jsx global>{`
        @keyframes appear {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-50px) rotate(15deg); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        .signature-font { font-family: 'Dancing Script', cursive; }
      `}</style>
        </div>
    )
}
