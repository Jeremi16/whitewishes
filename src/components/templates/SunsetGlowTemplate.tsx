"use client"

import { CardData } from "@/context/CardContext"
import { Sun } from "lucide-react"

export default function SunsetGlowTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-orange-400 via-rose-400 to-purple-500 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-white @container">

            <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-overlay">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-300 rounded-full blur-[100px] animate-[pulse_8s_infinite]" />
            </div>

            <div className="relative z-10 w-full max-w-2xl mx-4 @sm:mx-0 bg-white/10 backdrop-blur-2xl rounded-3xl p-6 @sm:p-12 @md:p-16 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] border border-white/20 animate-[appear_1s_ease-out_forwards] flex flex-col items-center text-center max-h-[90vh] overflow-y-auto no-scrollbar shrink-0">

                <div className="bg-gradient-to-tr from-yellow-300 to-orange-500 p-4 rounded-full shadow-lg mb-8 animate-[bounce_3s_ease-in-out_infinite]">
                    <Sun className="w-10 h-10 text-white fill-white" />
                </div>

                <p className="text-orange-200 font-bold tracking-[0.2em] uppercase text-xs mb-4">You light up my life</p>

                <h1 className="text-4xl @sm:text-6xl @md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 to-orange-100 drop-shadow-md break-words w-full shrink-0 px-2">
                    {data.receiverName}
                </h1>

                <div className="w-full max-w-md my-10 relative">
                    <div className="absolute -left-2 top-0 text-4xl text-orange-200/50">"</div>
                    <p className="text-xl @md:text-3xl leading-relaxed text-yellow-50 font-medium whitespace-pre-wrap italic drop-shadow-sm px-4">
                        {data.message}
                    </p>
                    <div className="absolute -right-2 bottom-0 text-4xl text-orange-200/50">"</div>
                </div>

                <div className="h-px w-24 bg-gradient-to-r from-transparent via-orange-200 to-transparent my-6" />

                <div className="flex flex-col items-center">
                    <span className="text-orange-200 font-bold text-xs uppercase tracking-widest mb-2">Warmly,</span>
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-orange-100">
                        {data.senderName}
                    </h2>
                </div>
            </div>

            <style jsx global>{`
        @keyframes appear {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;900&display=swap');
        .font-sans { font-family: 'Outfit', sans-serif; }
      `}</style>
        </div>
    )
}
