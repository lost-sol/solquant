import Image from "next/image";
import Link from "next/link";
import { getRoadmap, getWikiArticles } from "@/lib/notion";
import FAQ from "@/components/FAQ";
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
                                <h3 className="text-2xl xl:text-3xl font-bold mb-5 group-hover:text-solquant-gold transition-colors duration-300">
                                    Liquidity Levels
                                </h3>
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

            {/* The Development Lab */}
            <section className="w-full max-w-screen-2xl px-6 md:px-12 py-12 border-t border-white/5">
                <div className="p-4 md:p-8 rounded-2xl">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">the development lab</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            <span className="inline-flex items-center gap-1.5 text-solquant-gold font-medium"><span className="w-1.5 h-1.5 rounded-full bg-solquant-gold animate-pulse shadow-[0_0_6px_rgba(212,175,55,0.5)]"></span>Live</span> — SolQuant is always evolving. Here's a live look at the indicators we're currently polishing and the new tools we're dreaming up.
                        </p>
                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 lg:gap-8">
                        {roadmapItems.map((item: any) => {
                            let formattedDate = "";
                            if (item.date) {
                                const [year, month, day] = item.date.split('-').map(Number);
                                const dateObj = new Date(year, month - 1, day);
                                formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                            }

                            return (
                                <Link key={item.id} href={`/lab/${item.slug}`} className="break-inside-avoid mb-6 lg:mb-8 group block">
                                    <div className="flex flex-col p-6 bg-[#0a0a0a] border border-white/5 hover:border-solquant-gold/30 transition-all duration-300 gap-4 rounded-2xl group-hover:bg-[#111111] shadow-xl hover:scale-[1.02]">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-start justify-between gap-2">
                                                <span className="font-bold text-xl text-white group-hover:text-solquant-gold transition-colors leading-tight">{item.title}</span>
                                                <span className="text-[10px] font-medium text-solquant-gold uppercase tracking-wider whitespace-nowrap flex-shrink-0">
                                                    {item.status}
                                                </span>
                                            </div>
                                            {formattedDate && (
                                                <span className="text-xs text-gray-500 uppercase tracking-widest">
                                                    {formattedDate}
                                                </span>
                                            )}
                                        </div>

                                        <div className="space-y-4">
                                            {item.previewParagraphs && item.previewParagraphs.length > 0 ? (
                                                <div className="space-y-3">
                                                    {item.previewParagraphs.map((p: string, i: number) => (
                                                        <p key={i} className="text-sm text-gray-400 leading-relaxed line-clamp-3">{p}</p>
                                                    ))}
                                                </div>
                                            ) : (
                                                item.description && (
                                                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">{item.description}</p>
                                                )
                                            )}

                                            {item.previewImageUrls && item.previewImageUrls.length > 0 ? (
                                                <div className="grid gap-4 grid-cols-1">
                                                    {item.previewImageUrls.map((url: string, i: number) => (
                                                        <div key={i} className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-black shadow-inner">
                                                            <img
                                                                src={url}
                                                                alt={item.title}
                                                                className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                (item.imageUrl && item.imageUrl !== '/images/logo.png') && (
                                                    <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-black shadow-inner">
                                                        <img
                                                            src={item.imageUrl}
                                                            alt={item.title}
                                                            className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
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
                                    <h3 className="font-bold text-lg text-white mb-2 group-hover:text-solquant-gold transition-colors">
                                        {article.title}
                                    </h3>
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
            <FAQ />
        </div>
    );
}
