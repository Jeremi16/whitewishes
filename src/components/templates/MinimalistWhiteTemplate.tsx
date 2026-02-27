"use client"

import { CardData } from "@/context/CardContext"
import { Circle } from "lucide-react"

export default function MinimalistWhiteTemplate({ data }: { data: CardData }) {
    return (
        <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center p-8 @md:p-20 relative overflow-hidden font-sans text-black selection:bg-black selection:text-white @container">

            {/* Huge subtle typography background */}
            <div className="absolute -right-20 -top-20 opacity-[0.02] text-[400px] font-black leading-none pointer-events-none select-none tracking-tighter">
                W
            </div>

            <div className="relative z-10 w-full max-w-5xl animate-[slideUp_1s_cubic-bezier(0.16,1,0.3,1)_forwards]">

                <div className="flex justify-between items-start border-b-2 border-black pb-4 @md:pb-8 mb-8 @md:mb-16 gap-4">
                    <div className="flex-1 w-full min-w-0">
                        <span className="text-sm font-bold uppercase tracking-widest text-gray-400 block mb-2">Recipient</span>
                        <h1 className="text-4xl @sm:text-5xl @md:text-[100px] font-black leading-none tracking-tighter mix-blend-difference break-words">
                            {data.receiverName}
                        </h1>
                    </div>
                    <Circle className="w-12 h-12 @md:w-16 @md:h-16 text-black fill-black animate-[spin_10s_linear_infinite] flex-shrink-0" />
                </div>

                <div className="grid grid-cols-1 @md:grid-cols-12 gap-12">
                    <div className="@md:col-span-4 border-l-2 @md:border-l border-black pl-6 @md:pl-8">
                        <span className="text-sm font-bold uppercase tracking-widest text-gray-400 block mb-2">Sender</span>
                        <h2 className="text-3xl @md:text-5xl font-bold tracking-tight break-words">
                            {data.senderName}
                        </h2>
                        <div className="mt-16">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">Relation</span>
                            <p className="font-bold text-lg">{data.relation}</p>
                        </div>
                    </div>

                    <div className="@md:col-span-8">
                        <span className="text-sm font-bold uppercase tracking-widest text-gray-400 block mb-4 @md:mb-6">Message</span>
                        <p className="text-xl @md:text-4xl font-medium leading-[1.4] tracking-tight whitespace-pre-wrap break-words">
                            {data.message}
                        </p>
                    </div>
                </div>
            </div>

            <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(100px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
      `}</style>
        </div>
    )
}
