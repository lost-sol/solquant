"use client";
import React from "react";
import { motion } from "motion/react";

const DiscordIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.036.055a19.944 19.944 0 0 0 6.073 3.074.077.077 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.074-3.074.077.077 0 0 0 .036-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
    </svg>
);

const TwitterIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

const TelegramIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
);

const platformConfig = {
    discord: {
        icon: DiscordIcon,
        color: "text-[#5865F2]",
        bg: "bg-[#5865F2]/10",
        label: "Discord",
    },
    twitter: {
        icon: TwitterIcon,
        color: "text-[#1DA1F2]",
        bg: "bg-[#1DA1F2]/10",
        label: "X / Twitter",
    },
    telegram: {
        icon: TelegramIcon,
        color: "text-[#26A5E4]",
        bg: "bg-[#26A5E4]/10",
        label: "Telegram",
    },
};

const testimonials = [
    {
        text: "ngl these volume structure tools hit different. been trading 2 years and never understood order flow until now. entry game is completely different 📈",
        image: "https://api.dicebear.com/9.x/pixel-art/svg?seed=soldegen99&backgroundColor=1e1b4b&radius=50",
        name: "@sol_degen99",
        platform: "discord" as const,
        channel: "#trading-lounge",
        time: "2d ago",
    },
    {
        text: "liq heatmap is insane fr. stopped being exit liquidity the second i started using it. you can literally see the traps before you walk into them iykyk",
        image: "https://api.dicebear.com/9.x/pixel-art/svg?seed=liqhuntereth&backgroundColor=0f172a&radius=50",
        name: "@liq_hunter_eth",
        platform: "twitter" as const,
        channel: "futures trader",
        time: "5h ago",
    },
    {
        text: "tried every indicator suite on tradingview. solquant is the first that actually shows the market skeleton — the hidden structure moving price. worth every cent no cap",
        image: "https://api.dicebear.com/9.x/bottts/svg?seed=structurebreakr&backgroundColor=1a0a2e&radius=50",
        name: "@structurebreakr",
        platform: "discord" as const,
        channel: "#indicators",
        time: "1w ago",
    },
    {
        text: "backtested signals gave me the edge to actually trust my system and stop second-guessing every entry. discipline up, pnl followed. simple as that",
        image: "https://api.dicebear.com/9.x/pixel-art/svg?seed=0xsystematic&backgroundColor=0c1a1a&radius=50",
        name: "@0xsystematic",
        platform: "telegram" as const,
        channel: "solquant signals",
        time: "3d ago",
    },
    {
        text: "went from breakeven grinder to actually profitable in ~3 months using the pro suite. liq + volume combo is genuinely unmatched in volatile conditions ser",
        image: "https://api.dicebear.com/9.x/bottts/svg?seed=damiendegen&backgroundColor=1a0f0a&radius=50",
        name: "@damien_degen",
        platform: "discord" as const,
        channel: "#pro-members",
        time: "4d ago",
    },
    {
        text: "the indicators actually stack together as a system instead of random overlays fighting each other. this is what professional retail tooling looks like fr fr",
        image: "https://api.dicebear.com/9.x/pixel-art/svg?seed=defimei&backgroundColor=0a1a12&radius=50",
        name: "@defi_mei",
        platform: "twitter" as const,
        channel: "defi analyst",
        time: "6h ago",
    },
    {
        text: "used to get wicked out at key levels constantly. now i see the stop clusters before price touches them. trading with the algo not against it. changed everything",
        image: "https://api.dicebear.com/9.x/bottts/svg?seed=tylerbtcmaxi&backgroundColor=0f0a1a&radius=50",
        name: "@tyler_btcmaxi",
        platform: "discord" as const,
        channel: "#btc-trading",
        time: "1d ago",
    },
    {
        text: "education library alone justified the sub. knowing WHY the indicators work > blindly using them. solquant actually teaches the logic. rare for a tooling product",
        image: "https://api.dicebear.com/9.x/pixel-art/svg?seed=nadiacharts&backgroundColor=1a1208&radius=50",
        name: "@nadia_charts",
        platform: "twitter" as const,
        channel: "trader & educator",
        time: "2d ago",
    },
    {
        text: "5 years in crypto. strategist suite is the first thing that made me feel like i actually understand structural price movement at a deep level. gm to actually printing",
        image: "https://api.dicebear.com/9.x/bottts/svg?seed=carlosonchain&backgroundColor=0a1020&radius=50",
        name: "@carlos_onchain",
        platform: "telegram" as const,
        channel: "crypto community",
        time: "3d ago",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const TestimonialsColumn = (props: {
    className?: string;
    testimonials: typeof testimonials;
    duration?: number;
}) => {
    return (
        <div className={props.className}>
            <motion.div
                animate={{ translateY: "-50%" }}
                transition={{
                    duration: props.duration || 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-3 pb-3"
            >
                {[...new Array(2).fill(0).map((_, index) => (
                    <React.Fragment key={index}>
                        {props.testimonials.map(({ text, image, name, platform, channel, time }, i) => {
                            const plat = platformConfig[platform];
                            const PlatIcon = plat.icon;
                            return (
                                <div
                                    className="p-4 rounded-2xl border border-white/8 bg-[#0a0a0a] shadow-lg shadow-black/50 max-w-xs w-full hover:border-white/15 transition-colors duration-500"
                                    key={i}
                                >
                                    <div className="flex items-start gap-3 mb-3">
                                        <img
                                            width={40}
                                            height={40}
                                            src={image}
                                            alt={name}
                                            className="h-10 w-10 rounded-full border border-white/10 flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-white truncate">{name}</span>
                                                <span className={`inline-flex items-center gap-1 text-[10px] font-medium ${plat.color} flex-shrink-0`}>
                                                    <PlatIcon />
                                                    {plat.label}
                                                </span>
                                            </div>
                                            <div className="text-[11px] text-gray-600 truncate font-mono mt-0.5">
                                                {channel} · {time}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-300 leading-relaxed pl-0">{text}</p>
                                </div>
                            );
                        })}
                    </React.Fragment>
                ))]}
            </motion.div>
        </div>
    );
};

export default function Testimonials() {
    return (
        <section className="w-full py-24 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center max-w-xl mx-auto mb-14"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        what traders are saying
                    </h2>
                    <p className="mt-4 text-gray-400 text-base leading-relaxed">
                        From day traders to systematic strategists — here's what the SolQuant edge looks like in practice.
                    </p>
                </motion.div>

                <div className="flex justify-center gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[680px] overflow-hidden">
                    <TestimonialsColumn testimonials={firstColumn} duration={18} />
                    <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
                    <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={20} />
                </div>
            </div>
        </section>
    );
}
