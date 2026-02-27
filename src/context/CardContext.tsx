"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type CardData = {
    senderName: string
    receiverName: string
    relation: string
    tone: string
    message: string
    template: string
    customSlug?: string
}

const defaultCardData: CardData = {
    senderName: "",
    receiverName: "",
    relation: "Partner", // Partner, Friend, Crush, Family
    tone: "Romantic",    // Romantic, Funny, Sincere, Casual
    message: "",
    template: "Sweet Pink",
    customSlug: "",
}

type CardContextType = {
    data: CardData
    updateData: (updates: Partial<CardData>) => void
}

const CardContext = createContext<CardContextType | undefined>(undefined)

export function CardProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<CardData>(defaultCardData)

    const updateData = (updates: Partial<CardData>) => {
        setData((prev) => ({ ...prev, ...updates }))
    }

    return (
        <CardContext.Provider value={{ data, updateData }}>
            {children}
        </CardContext.Provider>
    )
}

export function useCardContext() {
    const context = useContext(CardContext)
    if (!context) {
        throw new Error("useCardContext must be used within a CardProvider")
    }
    return context
}
