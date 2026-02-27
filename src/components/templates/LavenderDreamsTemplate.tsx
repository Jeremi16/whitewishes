"use client"

import { CardData } from "@/context/CardContext"
import { Feather } from "lucide-react"

export default function LavenderDreamsTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden font-sans text-indigo-950 @container">

            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 z-0 bg-[#F4F4F5] overflow-hidden">
                <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-purple-300/40 mix-blend-multiply filter blur-[100px] animate-[blob_10s_infinite]" />
                <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-300/40 mix-blend-multiply filter blur-[100px] animate-[blob_10s_infinite_2s]" />
                <div className="absolute -bottom-[20%] left-[20%] w-[80%] h-[80%] rounded-full bg-pink-300/40 mix-blend-multiply filter blur-[100px] animate-[blob_10s_infinite_4s]" />
            </div>

            <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto no-scrollbar bg-white/30 backdrop-blur-2xl rounded-3xl p-6 @sm:p-10 @md:p-20 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border border-white/40 flex flex-col @md:flex-row gap-8 @md:gap-12 items-center animate-[fadeScan_1.5s_ease-out_forwards] mx-4 @sm:mx-0 shrink-0">

                <div className="flex-1 space-y-6 @md:space-y-8 text-center @md:text-left w-full">
                    <div className="w-16 h-16 bg-white/50 rounded-2xl flex items-center justify-center shadow-sm mx-auto @md:mx-0 shrink-0">
                        <Feather className="w-8 h-8 text-indigo-500" />
                    </div>

                    <div>
                        <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs">For My Dear</span>
                        <h1 className="text-4xl @sm:text-5xl @md:text-6xl font-light mt-2 tracking-tight break-words px-2 @md:px-0">
                            {data.receiverName}
                        </h1>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-indigo-200 to-transparent" />

                    <div>
                        <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs">From</span>
                        <h2 className="text-3xl font-bold mt-2 text-indigo-800">
                            {data.senderName}
                        </h2>
                    </div>
                </div>

                <div className="flex-[1.5] w-full bg-white/60 p-6 @sm:p-8 rounded-2xl shadow-inner border border-white/50 relative shrink-0">
                    <div className="absolute -top-4 -left-2 @sm:-left-4 text-5xl text-indigo-300">"</div>
                    <p className="text-lg @sm:text-xl @md:text-2xl leading-relaxed text-indigo-900/80 font-medium whitespace-pre-wrap italic">
                        {data.message}
                    </p>
                    <div className="absolute -bottom-8 -right-2 @sm:-right-4 text-5xl text-indigo-300">"</div>
                </div>

            </div>

            <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes fadeScan {
          from { opacity: 0; mask-image: linear-gradient(to right, transparent, transparent); }
          to { opacity: 1; mask-image: linear-gradient(to right, black, black); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700&display=swap');
        .font-sans { font-family: 'Outfit', sans-serif; }
      `}</style>
        </div>
    )
}
