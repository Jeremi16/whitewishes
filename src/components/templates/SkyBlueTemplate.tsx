"use client"

import { CardData } from "@/context/CardContext"
import { Cloud, Smile } from "lucide-react"

export default function SkyBlueTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-[#E0F2FE] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-sky-900 @container">

            {/* Animated Clouds Background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                <Cloud className="absolute -left-10 top-20 w-48 h-48 text-white fill-white animate-[drift_25s_linear_infinite]" />
                <Cloud className="absolute left-[30%] top-64 w-32 h-32 text-white fill-white animate-[drift_20s_linear_infinite_2s]" />
                <Cloud className="absolute right-10 top-10 w-64 h-64 text-white fill-white animate-[drift_35s_linear_infinite_5s]" />
                <Cloud className="absolute left-[60%] top-96 w-40 h-40 text-white fill-white animate-[drift_28s_linear_infinite_10s]" />
            </div>

            <div className="relative z-10 w-full max-w-2xl mx-4 @sm:mx-0 bg-white/60 backdrop-blur-xl rounded-[32px] @md:rounded-[40px] p-6 @sm:p-8 @md:p-14 shadow-2xl border-4 border-white/50 animate-[popIn_0.8s_cubic-bezier(0.34,1.56,0.64,1)_forwards] shrink-0">

                <div className="flex justify-center mb-8">
                    <div className="w-20 h-20 bg-sky-200 rounded-full flex items-center justify-center -mt-16 @md:-mt-20 border-4 border-white shadow-md animate-[bounce_3s_ease-in-out_infinite]">
                        <Smile className="w-10 h-10 text-sky-600" />
                    </div>
                </div>

                <div className="text-center space-y-6">
                    <div className="inline-block bg-sky-100 px-4 py-1.5 rounded-full text-sky-600 font-bold text-xs uppercase tracking-widest mb-2">
                        A Happy Wish For
                    </div>
                    <h1 className="text-4xl @sm:text-5xl @md:text-6xl font-black text-sky-950 tracking-tight break-words px-2">
                        {data.receiverName}
                    </h1>

                    <div className="py-6">
                        <p className="text-xl @md:text-2xl text-sky-800 leading-[1.6] font-medium whitespace-pre-wrap">
                            {data.message}
                        </p>
                    </div>

                    <div className="pt-6 border-t-2 border-dashed border-sky-200 flex flex-col items-center gap-2">
                        <span className="text-sky-500 font-bold text-sm">Sent by</span>
                        <h2 className="text-2xl @md:text-3xl font-bold text-sky-700 bg-sky-100 px-6 py-2 rounded-full inline-block max-w-full truncate">
                            {data.senderName}
                        </h2>
                    </div>
                </div>
            </div>

            <style jsx global>{`
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.8) translateY(40px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes drift {
          from { transform: translateX(-200px); }
          to { transform: translateX(120vw); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;900&display=swap');
        .font-sans { font-family: 'Nunito', sans-serif; }
      `}</style>
        </div>
    )
}
