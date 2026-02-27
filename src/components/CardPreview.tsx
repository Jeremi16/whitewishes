"use client"

import { CardData } from "@/context/CardContext"
import SweetPinkTemplate from "./templates/SweetPinkTemplate"
import ElegantGoldTemplate from "./templates/ElegantGoldTemplate"
import MinimalistWhiteTemplate from "./templates/MinimalistWhiteTemplate"
import SkyBlueTemplate from "./templates/SkyBlueTemplate"
import LavenderDreamsTemplate from "./templates/LavenderDreamsTemplate"
import MidnightSparkleTemplate from "./templates/MidnightSparkleTemplate"
import SunsetGlowTemplate from "./templates/SunsetGlowTemplate"
import EmeraldEnvyTemplate from "./templates/EmeraldEnvyTemplate"
import RubyRomanceTemplate from "./templates/RubyRomanceTemplate"

export const TEMPLATES = [
    "Sweet Pink",
    "Elegant Gold",
    "Minimalist White",
    "Sky Blue",
    "Lavender Dreams",
    "Midnight Sparkle",
    "Sunset Glow",
    "Emerald Envy",
    "Ruby Romance",
]

export type ViewMode = "mobile" | "tablet" | "desktop"

export function CardPreview({ data, mode = "mobile" }: { data: CardData, mode?: ViewMode }) {
    const renderTemplate = () => {
        switch (data.template) {
            case "Sweet Pink": return <SweetPinkTemplate data={data} />
            case "Elegant Gold": return <ElegantGoldTemplate data={data} />
            case "Minimalist White": return <MinimalistWhiteTemplate data={data} />
            case "Sky Blue": return <SkyBlueTemplate data={data} />
            case "Lavender Dreams": return <LavenderDreamsTemplate data={data} />
            case "Midnight Sparkle": return <MidnightSparkleTemplate data={data} />
            case "Sunset Glow": return <SunsetGlowTemplate data={data} />
            case "Emerald Envy": return <EmeraldEnvyTemplate data={data} />
            case "Ruby Romance": return <RubyRomanceTemplate data={data} />
            default: return <SweetPinkTemplate data={data} />
        }
    }

    const config = {
        mobile: { width: 375, height: 812, scale: 0.65, rounding: 'rounded-[32px]', frameWidth: 12 },
        tablet: { width: 768, height: 1024, scale: 0.45, rounding: 'rounded-[24px]', frameWidth: 8 },
        desktop: { width: 1440, height: 900, scale: 0.3, rounding: 'rounded-xl', frameWidth: 4 },
    }

    const { width, height, scale, rounding, frameWidth } = config[mode]

    const containerWidth = width * scale
    const containerHeight = height * scale

    return (
        <div
            className={`relative shadow-2xl bg-slate-900 mx-auto transition-all duration-300 ease-in-out shrink-0 ${rounding}`}
            style={{
                width: containerWidth + frameWidth * 2,
                height: containerHeight + frameWidth * 2,
                padding: frameWidth
            }}
        >
            {/* Top notch simulation for mobile only */}
            {mode === "mobile" && (
                <div className="absolute top-0 inset-x-0 h-5 flex justify-center z-[60]">
                    <div className="w-24 h-4 bg-slate-900 rounded-b-2xl"></div>
                </div>
            )}

            <div className={`relative w-full h-full overflow-hidden bg-white ${mode === "mobile" ? "rounded-[20px]" : mode === "tablet" ? "rounded-[16px]" : "rounded-[8px]"}`}>
                {/* The actual template scaled down properly inside its container */}
                <div
                    className="pointer-events-none select-none absolute top-0 left-0 [&>div]:!min-h-full transition-all duration-300 ease-in-out"
                    style={{
                        width,
                        height,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                    }}>
                    {renderTemplate()}
                </div>
            </div>

            {/* Overlay to catch clicks during preview */}
            <div className="absolute inset-0 z-50 pointer-events-auto"></div>
        </div>
    )
}

