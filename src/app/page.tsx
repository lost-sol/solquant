import Image from "next/image";
import Link from "next/link";
import { getRoadmap, getWikiArticles } from "@/lib/notion";
import FAQ from "@/components/FAQ";
import { faqJsonLd } from "@/data/faq";
import { pageMeta, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo";
import ExplorerCard from "@/components/explorer/ExplorerCard";
import manifest from "@/data/backtest-explorer/manifest.json";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import {
    type FeatureItem,
    PricingTable,
    PricingTableBody,
    PricingTableHeader,
    PricingTableHead,
    PricingTableRow,
    PricingTableCell,
    PricingTablePlan,
} from "@/components/ui/pricing-table";
import { Shield, Users, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const PRICING_FEATURES: FeatureItem[] = [
    { label: "Backtested Strategies", values: [false, false, true], highlightChecked: true },
    { label: "Liquidation Levels", values: [false, true, true], highlightChecked: true },
    { label: "Foundation TA", values: [true, true, true] },
    { label: "Trend MTF", values: [true, true, true] },
    { label: "WaveTrend Oscillator", values: [true, true, true] },
    { label: "WaveTrend Oscillator CVD-Z", values: [true, true, true] },
    { label: "HeikenAshi Trend", values: [true, true, true] },
    { label: "Synthetic Max Pain", values: [true, true, true] },
    { label: "PVSRA Volume Trend", values: [true, true, true] },
    { label: "Community Library", values: [true, true, true] },
];

export const metadata = pageMeta("/", SITE_TITLE, SITE_DESCRIPTION);

export default async function Home() {
    const [roadmapItems, wikiArticles] = await Promise.all([
        getRoadmap(),
        getWikiArticles(),
    ]);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-foreground">
            {/* Hero Section */}
            <Hero />

            {/* Indicators Section */}
            <section id="indicators" className="w-full max-w-screen-2xl px-6 py-32 mx-auto border-t border-white/5">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">indicators</h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Precision-built tools that reveal the market's hidden structure — before the candle closes.
                    </p>
                </div>

                {/* Featured: Liquidity Levels */}
                <Link href="/docs/liquidation-levels" className="group block w-full relative rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-solquant-gold/25 transition-all duration-700 shadow-2xl mb-10">
                    {/* Ambient gold glow on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-[radial-gradient(ellipse_at_left_center,rgba(212,175,55,0.04)_0%,transparent_60%)] z-10" />

                    <div className="flex flex-col lg:flex-row min-h-[400px]">
                        {/* Left: Content */}
                        <div className="flex-1 p-10 xl:p-14 flex flex-col justify-between relative z-20">
                            {/* Vertical gold accent line */}
                            <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-solquant-gold/30 to-transparent" />

                            <div className="pl-6">
                                <p className="font-mono text-2xl xl:text-3xl font-bold mb-5 group-hover:text-solquant-gold transition-colors duration-300">
                                    Liquidity Levels
                                </p>
                                <p className="text-gray-400 leading-relaxed max-w-md text-sm md:text-base">
                                    Identifies high-probability liquidity zones where stop hunts and engineered moves originate. See exactly where the market is targeting before price ever gets there.
                                </p>
                                <p className="text-gray-400 leading-relaxed max-w-md text-sm md:text-base mt-4">
                                    Markets are driven by the mechanics of the order book, not just sentiment. In crypto, price movements are often accelerated by liquidity cascades. When price hits a cluster of liquidation levels, the exchange is forced to execute automated &ldquo;Market Sell&rdquo; or &ldquo;Market Buy&rdquo; orders. This creates a feedback loop: one liquidation triggers the next, causing the price to &ldquo;teleport&rdquo; much further and faster than it would during organic trading.
                                </p>
                            </div>

                            <div className="pl-6 mt-8">
                                <Button variant="outline" size="lg" className="pointer-events-none group-hover:border-solquant-gold/40 group-hover:text-solquant-gold transition-all duration-300">
                                    View Indicator
                                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </Button>
                            </div>
                        </div>

                        {/* Right: Video */}
                        <div className="relative lg:w-[58%] min-h-[260px] lg:min-h-0">
                            {/* Left-edge fade to blend with card bg */}
                            <div className="absolute inset-y-0 left-0 w-24 lg:w-40 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
                            {/* Top-edge fade for mobile */}
                            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a0a0a] to-transparent z-10 pointer-events-none lg:hidden" />
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700"
                            >
                                <source src="/timelapse_2.mp4" type="video/mp4" />
                            </video>
                        </div>
                    </div>
                </Link>

                {/* Scrolling carousel */}
                <div className="w-full overflow-hidden py-8 mb-10 border-y border-white/5">
                    <div className="flex animate-scroll hover:[animation-play-state:paused] gap-12 px-6">
                        {[...wikiArticles, ...wikiArticles].map((article: any, idx: number) => (
                            <Link
                                key={`${article.id}-${idx}`}
                                href={`/docs/${article.slug}`}
                                className="flex-shrink-0 group flex flex-col items-center space-y-4"
                            >
                                <div className="relative w-64 h-40 rounded-2xl overflow-hidden border border-white/10 group-hover:border-solquant-gold/50 transition-all duration-500 shadow-2xl">
                                    <Image
                                        src={article.screenshotUrl || article.imageUrl || '/images/logo.png'}
                                        alt={article.title}
                                        fill
                                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                                </div>
                                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 group-hover:text-solquant-gold transition-colors font-mono">
                                    {article.title}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="text-center">
                    <Button variant="ghost" size="lg" asChild>
                        <Link href="/docs">View All Indicators</Link>
                    </Button>
                </div>
            </section>

            {/* Strategies Section */}
            <section id="strategies" className="w-full max-w-screen-2xl px-6 py-32 mx-auto border-t border-white/5">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">trading strategies</h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Deep-dive into backtested performance across tokens, parameters, and market conditions.
                        Full transparency on returns, drawdowns, and individual trades.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {manifest.strategies.slice(0, 3).map((strategy) => (
                        <ExplorerCard key={strategy.id} strategy={strategy} />
                    ))}
                </div>
                <div className="text-center">
                    <Button variant="ghost" size="lg" asChild>
                        <Link href="/strategies">View All Strategies</Link>
                    </Button>
                </div>
            </section>

            {/* Pricing / Product Suites */}
            <section id="suites" className="w-full px-6 py-32 mx-auto border-t border-white/5">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">choose your level. own your edge.</h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Every tier is built on the same core philosophy — show you the market's true structure, not lagging noise.
                    </p>
                </div>

                <PricingTable className="mx-auto my-5 max-w-5xl">
                    <PricingTableHeader>
                        <PricingTableRow>
                            <th className="p-2" />
                            <th className="p-1">
                                <PricingTablePlan
                                    name="Trader"
                                    price="$19.99/mo"
                                    icon={Shield}
                                >
                                    <Button variant="outline" size="sm" className="w-full" asChild>
                                        <Link
                                            href="https://whop.com/solquant/tradercore/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Subscribe via Whop
                                        </Link>
                                    </Button>
                                    <p className="mt-3 text-[9px] text-gray-600 text-center leading-relaxed">
                                        Redirects to our secure Whop store. Subject to our{" "}
                                        <Link href="/terms" className="text-gray-500 underline hover:text-solquant-gold">Terms</Link>
                                        {" "}and{" "}
                                        <Link href="/privacy" className="text-gray-500 underline hover:text-solquant-gold">Privacy Policy</Link>.
                                    </p>
                                </PricingTablePlan>
                            </th>
                            <th className="p-1">
                                <PricingTablePlan
                                    name="Pro Trader"
                                    price="$39.99/mo"
                                    icon={Users}
                                    className="after:pointer-events-none after:absolute after:-inset-0.5 after:rounded-[inherit] after:bg-gradient-to-b after:from-solquant-gold/20 after:to-transparent after:blur-[2px] border-solquant-gold/30"
                                >
                                    <Button size="sm" className="w-full" asChild>
                                        <Link
                                            href="https://whop.com/solquant/solquant-pro-trader/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Subscribe via Whop
                                        </Link>
                                    </Button>
                                    <p className="mt-3 text-[9px] text-gray-600 text-center leading-relaxed">
                                        Redirects to our secure Whop store. Subject to our{" "}
                                        <Link href="/terms" className="text-gray-500 underline hover:text-solquant-gold">Terms</Link>
                                        {" "}and{" "}
                                        <Link href="/privacy" className="text-gray-500 underline hover:text-solquant-gold">Privacy Policy</Link>.
                                    </p>
                                </PricingTablePlan>
                            </th>
                            <th className="p-1">
                                <PricingTablePlan
                                    name="Strategist"
                                    price="$59.99/mo"
                                    icon={Rocket}
                                >
                                    <Button variant="outline" size="sm" className="w-full" asChild>
                                        <Link
                                            href="https://whop.com/solquant/strategist-d2/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Subscribe via Whop
                                        </Link>
                                    </Button>
                                    <p className="mt-3 text-[9px] text-gray-600 text-center leading-relaxed">
                                        Redirects to our secure Whop store. Subject to our{" "}
                                        <Link href="/terms" className="text-gray-500 underline hover:text-solquant-gold">Terms</Link>
                                        {" "}and{" "}
                                        <Link href="/privacy" className="text-gray-500 underline hover:text-solquant-gold">Privacy Policy</Link>.
                                    </p>
                                </PricingTablePlan>
                            </th>
                        </PricingTableRow>
                    </PricingTableHeader>
                    <PricingTableBody>
                        {PRICING_FEATURES.map((feature, index) => (
                            <PricingTableRow key={index}>
                                <PricingTableHead className="text-gray-400">{feature.label}</PricingTableHead>
                                {feature.values.map((value, i) => (
                                    <PricingTableCell key={i} highlight={feature.highlightChecked}>{value}</PricingTableCell>
                                ))}
                            </PricingTableRow>
                        ))}
                    </PricingTableBody>
                </PricingTable>
            </section>

            {/* Testimonials */}
            <Testimonials />

            {/* Lab Section */}
            <section className="w-full max-w-7xl px-6 py-32 mx-auto border-t border-white/5">
                {/* Section header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">lab</h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Internal research, upcoming releases, and platform updates.
                    </p>
                </div>

                {/* Featured post */}
                {roadmapItems[0] && (() => {
                    const item = roadmapItems[0];
                    const thumbnail = item.previewImageUrls?.[0] ?? (item.imageUrl !== '/images/logo.png' ? item.imageUrl : null);
                    const preview = item.previewParagraphs?.[0] ?? item.description ?? "";
                    const date = item.date ? (() => { const [y,m,d] = item.date.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); })() : "";
                    return (
                        <Link href={`/lab/${item.slug}`} className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300 mb-6">
                            {thumbnail && (
                                <div className="w-full h-72 bg-black border-b border-white/5 overflow-hidden">
                                    <img src={thumbnail} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            )}
                            <div className="p-7 flex flex-col gap-3">
                                {item.status && <span className="text-xs font-mono text-solquant-gold/70 uppercase tracking-widest">{item.status}</span>}
                                <p className="font-mono font-bold text-2xl text-white group-hover:text-[#e0a82e] transition-colors leading-snug">{item.title}</p>
                                {preview && <p className="text-sm font-mono text-gray-400 leading-relaxed line-clamp-3 max-w-3xl">{preview}</p>}
                                <div className="flex items-center gap-2 pt-4 mt-auto border-t border-white/5">
                                    <Image src="/images/logo.png" alt="SolQuant" width={16} height={16} className="opacity-50 rounded-full" />
                                    <span className="text-xs font-mono text-gray-500">SolQuant</span>
                                    {date && <span className="text-xs font-mono text-gray-600">· {date}</span>}
                                </div>
                            </div>
                        </Link>
                    );
                })()}

                {/* 3-column grid — next 3 posts */}
                {roadmapItems.length > 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {roadmapItems.slice(1, 4).map((item: any) => {
                            const thumbnail = item.previewImageUrls?.[0] ?? (item.imageUrl !== '/images/logo.png' ? item.imageUrl : null);
                            const preview = item.previewParagraphs?.[0] ?? item.description ?? "";
                            const date = item.date ? (() => { const [y,m,d] = item.date.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); })() : "";
                            return (
                                <Link key={item.id} href={`/lab/${item.slug}`} className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300">
                                    {thumbnail && (
                                        <div className="w-full h-40 bg-black border-b border-white/5 overflow-hidden">
                                            <img src={thumbnail} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                        </div>
                                    )}
                                    <div className="p-5 flex flex-col flex-grow gap-1">
                                        {item.status && <span className="text-xs font-mono text-solquant-gold/70 uppercase tracking-widest">{item.status}</span>}
                                        <p className="font-mono font-bold text-base text-white group-hover:text-[#e0a82e] transition-colors leading-snug">{item.title}</p>
                                        <p className="text-sm font-mono text-gray-400 leading-relaxed line-clamp-2 flex-grow">{preview}</p>
                                        <div className="flex items-center gap-2 pt-4 mt-auto border-t border-white/5">
                                            <Image src="/images/logo.png" alt="SolQuant" width={16} height={16} className="opacity-50 rounded-full" />
                                            <span className="text-xs font-mono text-gray-500">SolQuant</span>
                                            {date && <span className="text-xs font-mono text-gray-600">· {date}</span>}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                <div className="text-center">
                    <Button variant="ghost" size="lg" asChild>
                        <Link href="/lab">View All Posts</Link>
                    </Button>
                </div>
            </section>

            {/* Community Library */}
            <section className="w-full py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden border-t border-white/5">
                <div className="w-full max-w-screen-2xl px-6 mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">the community library</h2>
                        <p className="max-w-2xl mx-auto text-sm text-gray-500 leading-relaxed">
                            Start with our free "Lite" tools to understand the SolQuant edge before stepping into the Inner Circle.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {wikiArticles.filter((a: any) => a.categories?.includes('Community')).map((article: any) => (
                            <Link key={article.id} href={`/docs/${article.slug}`} className="group flex flex-col bg-[#0a0a0a] hover:bg-[#111111] border border-white/5 hover:border-solquant-gold/20 rounded-2xl overflow-hidden transition-all duration-300">
                                {(article.screenshotUrl || article.imageUrl) && (
                                    <div className="w-full h-40 bg-black relative border-b border-white/5 overflow-hidden">
                                        <img src={article.screenshotUrl || article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                )}
                                <div className="p-5 flex flex-col flex-grow">
                                    <p className="font-mono font-bold text-lg text-white mb-2 group-hover:text-solquant-gold transition-colors">
                                        {article.title}
                                    </p>
                                    <p className="text-sm font-mono text-gray-400 flex-grow leading-relaxed line-clamp-2">
                                        {article.hook || article.summary || "Select to view detailed mechanics and configuration."}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center">
                        <Button variant="ghost" size="lg" asChild>
                            <Link href="/docs">
                                Explore Free Indicators
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="w-full max-w-4xl px-6 py-16 text-center border-t border-white/5">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">who we are</h2>
                <div className="py-8 px-4 border-t border-b border-solquant-gold/20">
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-3xl mx-auto">
                        We're systems architects, not hedge fund bros. SolQuant was born because retail technical analysis is often broken. We build high-precision tools for traders who are tired of basic RSI and want to see the market's 'wireframe' — the hidden structure of volume and time that dictates where price goes next. <Link href="/about" className="text-solquant-gold hover:text-yellow-600 transition-colors font-bold ml-1">more...</Link>
                    </p>
                </div>
            </section>

            {/* FAQ Section */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <FAQ />
        </div>
    );
}
