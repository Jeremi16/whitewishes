"use client"

import { CardData } from "@/context/CardContext"
import { Flame } from "lucide-react"

export default function RubyRomanceTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-[#450A0A] flex items-center justify-center p-6 relative overflow-hidden font-sans @container">

            {/* Deep Red Mesh */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/30 rounded-full blur-[100px] mix-blend-screen" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-rose-600/20 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="relative z-10 w-full max-w-3xl mx-4 @sm:mx-0 bg-gradient-to-b from-[#7F1D1D] to-[#450A0A] rounded-[2rem] @md:rounded-[4rem] p-2 shadow-2xl animate-[appear_1.2s_ease-out_forwards] max-h-[90vh] flex flex-col shrink-0">
                <div className="w-full h-full border border-red-500/30 rounded-[1.8rem] @md:rounded-[3.8rem] p-6 @sm:p-8 @md:p-16 flex flex-col items-center text-center overflow-y-auto no-scrollbar shrink-0">

                    <div className="mb-10 text-red-200 relative">
                        <div className="absolute inset-0 bg-red-500 blur-xl opacity-50 animate-[pulse_2s_infinite]" />
                        <Flame className="w-14 h-14 relative z-10 animate-[bounce_3s_infinite]" />
                    </div>

                    <h1 className="text-4xl @sm:text-5xl @md:text-7xl font-bold text-red-50 tracking-tight break-words px-4 mb-4">
                        {data.receiverName}
                    </h1>

                    <div className="w-32 h-1 bg-red-500/50 rounded-full my-8" />

                    <p className="text-xl @md:text-3xl text-red-100/90 leading-relaxed font-light whitespace-pre-wrap max-w-2xl">
                        {data.message}
                    </p>

                    <div className="mt-8 @md:mt-16 flex items-center gap-2 @sm:gap-4 shrink-0">
                        <div className="w-8 @sm:w-12 h-px bg-red-400/50" />
                        <span className="text-red-200 font-bold uppercase tracking-widest text-xs @sm:text-sm">Forever Yours</span>
                        <div className="w-8 @sm:w-12 h-px bg-red-400/50" />
                    </div>

                    <h2 className="text-3xl @md:text-4xl font-bold text-red-400 mt-4">
                        {data.senderName}
                    </h2>

                </div>
            </div>

            <style jsx global>{`
        @keyframes appear {
          from { opacity: 0; filter: blur(20px); transform: scale(1.05); }
          to { opacity: 1; filter: blur(0); transform: scale(1); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;700;800&display=swap');
        .font-sans { font-family: 'Syne', sans-serif; }
      `}</style>
        </div>
    )
}
