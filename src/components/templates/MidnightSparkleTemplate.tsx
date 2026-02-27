"use client"

import { CardData } from "@/context/CardContext"
import { Moon, Star } from "lucide-react"

export default function MidnightSparkleTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-[#020617] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-slate-100 @container">

            {/* Starry Night CSS Background */}
            <div className="absolute inset-0 z-0">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full animate-[twinkle_var(--duration)_ease-in-out_infinite_var(--delay)]"
                        style={{
                            top: `${(i * 13) % 100}%`,
                            left: `${(i * 29) % 100}%`,
                            width: `${(i * 11) % 3 + 1}px`,
                            height: `${(i * 11) % 3 + 1}px`,
                            // @ts-ignore
                            '--duration': `${(i * 7) % 3 + 2}s`,
                            '--delay': `${(i * 5) % 2}s`,
                            opacity: ((i * 17) % 70) / 100 + 0.3
                        }}
                    />
                ))}
                {/* Subtle glowing nebula */}
                <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
                <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
            </div>

            <div className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center animate-[reveal_2s_ease-out_forwards] max-h-full overflow-y-auto no-scrollbar py-12">

                <Moon className="w-12 h-12 @md:w-16 @md:h-16 text-indigo-300 fill-indigo-300 drop-shadow-[0_0_15px_rgba(165,180,252,0.8)] mb-8 @md:mb-12 animate-[pulse_4s_infinite] shrink-0" />

                <div className="relative px-4 w-full">
                    <h1 className="text-4xl @sm:text-6xl @md:text-[80px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] break-words">
                        {data.receiverName}
                    </h1>
                    <Star className="absolute -top-4 -right-2 @md:-right-12 w-6 h-6 @md:w-8 @md:h-8 text-yellow-200 fill-yellow-200 animate-[spin_10s_linear_infinite]" />
                </div>

                <div className="my-8 @md:my-10 w-full max-w-lg bg-slate-900/50 backdrop-blur-md border border-slate-700/50 p-6 @sm:p-8 rounded-2xl shadow-[0_0_30px_rgba(30,58,138,0.2)] shrink-0 mx-4 @sm:mx-0">
                    <p className="text-lg @sm:text-xl @md:text-2xl leading-[1.8] text-slate-300 whitespace-pre-wrap font-light">
                        {data.message}
                    </p>
                </div>

                <div className="flex items-center gap-2 @sm:gap-4 mt-4 @md:mt-8 shrink-0">
                    <div className="w-10 h-px bg-slate-700" />
                    <p className="text-slate-400 font-medium tracking-widest text-sm uppercase">Sent by</p>
                    <h2 className="text-2xl font-bold text-indigo-400">
                        {data.senderName}
                    </h2>
                    <div className="w-10 h-px bg-slate-700" />
                </div>

            </div>

            <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 10px rgba(255,255,255,0.8); }
        }
        @keyframes reveal {
          0% { opacity: 0; transform: translateY(50px); filter: blur(10px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0px); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;700;800&display=swap');
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>
        </div>
    )
}
