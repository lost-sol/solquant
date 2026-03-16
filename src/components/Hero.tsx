"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Character {
    char: string
    x: number
    y: number
    speed: number
}

class TextScramble {
    el: HTMLElement
    chars: string
    queue: Array<{
        from: string
        to: string
        start: number
        end: number
        char?: string
    }>
    frame: number
    frameRequest: number
    resolve: (value: void | PromiseLike<void>) => void

    constructor(el: HTMLElement) {
        this.el = el
        this.chars = '!<>-_\\/[]{}—=+*^?#'
        this.queue = []
        this.frame = 0
        this.frameRequest = 0
        this.resolve = () => { }
        this.update = this.update.bind(this)
    }

    setText(newText: string) {
        const oldText = this.el.innerText
        const length = Math.max(oldText.length, newText.length)
        const promise = new Promise<void>((resolve) => (this.resolve = resolve))
        this.queue = []

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || ''
            const to = newText[i] || ''
            const start = Math.floor(Math.random() * 40)
            const end = start + Math.floor(Math.random() * 40)
            this.queue.push({ from, to, start, end })
        }

        cancelAnimationFrame(this.frameRequest)
        this.frame = 0
        this.update()
        return promise
    }

    update() {
        let output = ''
        let complete = 0

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i]
            if (this.frame >= end) {
                complete++
                output += to
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.chars[Math.floor(Math.random() * this.chars.length)]
                    this.queue[i].char = char
                }
                output += `<span style="color:#D4AF37;opacity:0.7">${char}</span>`
            } else {
                output += from
            }
        }

        this.el.innerHTML = output
        if (complete === this.queue.length) {
            this.resolve()
        } else {
            this.frameRequest = requestAnimationFrame(this.update)
            this.frame++
        }
    }
}

const ScrambledTitle: React.FC = () => {
    const elementRef = useRef<HTMLHeadingElement>(null)
    const scramblerRef = useRef<TextScramble | null>(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        if (elementRef.current && !scramblerRef.current) {
            scramblerRef.current = new TextScramble(elementRef.current)
            setMounted(true)
        }
    }, [])

    useEffect(() => {
        if (mounted && scramblerRef.current) {
            const phrases = [
                'stop guessing.',
                'start seeing.',
                'liquidity doesn\'t lie.',
                'exit liquidity no more.',
                'hunt the hunters.',
                'market structure. decoded.',
                'precision over luck.',
            ]

            let counter = 0
            const next = () => {
                if (scramblerRef.current) {
                    scramblerRef.current.setText(phrases[counter]).then(() => {
                        setTimeout(next, 2200)
                    })
                    counter = (counter + 1) % phrases.length
                }
            }

            next()
        }
    }, [mounted])

    return (
        <h1
            ref={elementRef}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground min-h-[1.2em]"
            style={{ fontFamily: "'JetBrains Mono', sans-serif" }}
        >
            stop guessing.
        </h1>
    )
}

const RainingLetters: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([])
    const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set())

    const createCharacters = useCallback(() => {
        const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
        const charCount = 200
        const newCharacters: Character[] = []

        for (let i = 0; i < charCount; i++) {
            newCharacters.push({
                char: allChars[Math.floor(Math.random() * allChars.length)],
                x: Math.random() * 100,
                y: Math.random() * 100,
                speed: 0.05 + Math.random() * 0.15,
            })
        }

        return newCharacters
    }, [])

    useEffect(() => {
        setCharacters(createCharacters())
    }, [createCharacters])

    useEffect(() => {
        const updateActiveIndices = () => {
            const newActiveIndices = new Set<number>()
            const numActive = Math.floor(Math.random() * 3) + 2
            for (let i = 0; i < numActive; i++) {
                newActiveIndices.add(Math.floor(Math.random() * characters.length))
            }
            setActiveIndices(newActiveIndices)
        }

        const flickerInterval = setInterval(updateActiveIndices, 80)
        return () => clearInterval(flickerInterval)
    }, [characters.length])

    useEffect(() => {
        let animationFrameId: number

        const updatePositions = () => {
            setCharacters((prevChars) =>
                prevChars.map((char) => ({
                    ...char,
                    y: char.y + char.speed,
                    ...(char.y >= 100 && {
                        y: -5,
                        x: Math.random() * 100,
                        char: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"[
                            Math.floor(Math.random() * 64)
                        ],
                    }),
                }))
            )
            animationFrameId = requestAnimationFrame(updatePositions)
        }

        animationFrameId = requestAnimationFrame(updatePositions)
        return () => cancelAnimationFrame(animationFrameId)
    }, [])

    return (
        <>
            {characters.map((char, index) => (
                <span
                    key={index}
                    className="absolute select-none pointer-events-none"
                    style={{
                        left: `${char.x}%`,
                        top: `${char.y}%`,
                        transform: 'translate(-50%, -50%)',
                        color: activeIndices.has(index) ? '#D4AF37' : '#454545',
                        textShadow: activeIndices.has(index)
                            ? '0 0 8px rgba(212,175,55,0.8), 0 0 16px rgba(212,175,55,0.4)'
                            : 'none',
                        opacity: activeIndices.has(index) ? 1 : 0.8,
                        fontSize: '1.1rem',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: activeIndices.has(index) ? 700 : 300,
                        transition: 'color 0.1s, text-shadow 0.1s',
                        willChange: 'top',
                    }}
                >
                    {char.char}
                </span>
            ))}
        </>
    )
}

export default function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-[#050505] pt-24 pb-0">
            {/* Raining chars background */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <RainingLetters />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 space-y-8">
                <ScrambledTitle />

                <p className="max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed">
                    Most TradingView indicators lag behind the price. We build tools that show you the market's true skeleton—the volume and leverage that actually move the needle before the candle even closes.
                </p>

                <Button size="lg" asChild>
                    <Link href="/#suites" className="gap-2">
                        <span>Get Started</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </Button>

                {/* Video below text */}
                <div className="w-full max-w-2xl mt-8 rounded-2xl overflow-hidden border border-solquant-gold/20 shadow-[0_0_60px_rgba(212,175,55,0.08)]">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-auto object-cover opacity-80"
                    >
                        <source src="/timelapse_2.mp4" type="video/mp4" />
                    </video>
                </div>
            </div>
        </section>
    )
}
