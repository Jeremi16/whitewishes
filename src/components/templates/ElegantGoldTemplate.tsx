"use client"

import { CardData } from "@/context/CardContext"
import { Sparkles } from "lucide-react"

export default function ElegantGoldTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-[#0F172A] flex flex-col items-center justify-center p-6 relative overflow-hidden font-serif @container">
            {/* Golden gradient background pulse */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none mix-blend-screen opacity-20">
                <div className="w-[800px] h-[800px] bg-gradient-to-tr from-transparent via-yellow-600 to-transparent rounded-full blur-3xl animate-[spin_30s_linear_infinite]" />
            </div>

            <div className="relative z-10 max-w-3xl w-full text-center border-l border-r border-yellow-800/30 px-4 @md:px-16 py-12 @md:py-24 bg-slate-950/40 backdrop-blur-sm animate-[appear_1.5s_ease-out_forwards]">

                <div className="flex justify-center mb-10 text-yellow-500">
                    <Sparkles className="w-12 h-12" />
                </div>

                <div className="space-y-6">
                    <p className="text-yellow-600/80 font-sans font-bold tracking-[0.3em] uppercase text-xs">To The One & Only</p>
                    <h1 className="text-4xl @sm:text-5xl @md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200 drop-shadow-[0_0_15px_rgba(234,179,8,0.2)] break-words w-full px-2">
                        {data.receiverName}
                    </h1>
                </div>

                <div className="my-16 flex items-center justify-center gap-4">
                    <div className="h-px bg-gradient-to-r from-transparent to-yellow-800/50 w-full max-w-[100px]" />
                    <div className="w-2 h-2 rounded-full bg-yellow-600" />
                    <div className="h-px bg-gradient-to-l from-transparent to-yellow-800/50 w-full max-w-[100px]" />
                </div>

                <div className="relative group px-6">
                    <p className="text-xl @md:text-3xl text-yellow-100/90 leading-relaxed whitespace-pre-wrap font-light italic break-words">
                        {data.message}
                    </p>
                    <div className="absolute -left-2 @md:-left-4 -top-8 text-6xl text-yellow-800/30 font-serif opacity-50 select-none">"</div>
                    <div className="absolute -right-2 @md:-right-4 -bottom-12 text-6xl text-yellow-800/30 font-serif opacity-50 select-none">"</div>
                </div>

                <div className="mt-24 space-y-4">
                    <p className="text-yellow-600/80 font-sans font-bold tracking-[0.3em] uppercase text-xs">Yours Truly</p>
                    <h2 className="text-2xl @md:text-4xl font-bold text-yellow-500">
                        — {data.senderName}
                    </h2>
                </div>
            </div>

            <style jsx global>{`
        @keyframes appear {
          from { opacity: 0; filter: blur(10px); }
          to { opacity: 1; filter: blur(0px); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
      `}</style>
        </div>
    )
}
