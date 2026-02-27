"use client"

import { CardData } from "@/context/CardContext"
import { Leaf } from "lucide-react"

export default function EmeraldEnvyTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-[#064E3B] flex flex-col items-center justify-center p-6 @sm:p-10 relative overflow-hidden font-serif @container">

            {/* Elegant botanical background */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
                <div className="w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-400 via-[#064E3B] to-[#022c22] animate-[spin_60s_linear_infinite]" />
            </div>

            <div className="relative z-10 max-w-4xl w-full mx-2 @sm:mx-0 grid grid-cols-1 @md:grid-cols-2 gap-0 shadow-2xl rounded-[32px] @md:rounded-tr-[3rem] @md:rounded-bl-[3rem] overflow-y-auto no-scrollbar max-h-[90vh] bg-white/5 border border-emerald-800/50 backdrop-blur-sm animate-[appear_1s_ease-out_forwards] shrink-0">

                {/* Left Side */}
                <div className="bg-emerald-900/80 p-8 @sm:p-10 @md:p-16 flex flex-col justify-center items-start text-emerald-50 relative shrink-0 w-full min-h-[40vh] @md:min-h-0">
                    <div className="absolute top-0 right-0 p-8 opacity-20">
                        <Leaf className="w-32 h-32 text-emerald-300" />
                    </div>
                    <Leaf className="w-8 h-8 text-emerald-400 mb-8" />
                    <p className="text-emerald-400/80 tracking-[0.2em] text-xs uppercase font-sans font-bold mb-4">To</p>
                    <h1 className="text-4xl @sm:text-5xl @md:text-6xl font-black break-words w-full leading-tight">
                        {data.receiverName}
                    </h1>
                </div>

                {/* Right Side */}
                <div className="bg-emerald-50 p-8 @sm:p-10 @md:p-16 flex flex-col justify-between text-emerald-950 shrink-0 w-full">
                    <div>
                        <p className="text-xl @md:text-2xl leading-[1.8] whitespace-pre-wrap italic font-medium">
                            {data.message}
                        </p>
                    </div>
                    <div className="mt-12 pt-8 border-t border-emerald-200/50">
                        <p className="text-emerald-700/60 tracking-widest text-xs uppercase font-sans font-bold mb-2">From</p>
                        <h2 className="text-2xl @md:text-3xl font-bold">
                            {data.senderName}
                        </h2>
                    </div>
                </div>

            </div>

            <style jsx global>{`
        @keyframes appear {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
      `}</style>
        </div>
    )
}
