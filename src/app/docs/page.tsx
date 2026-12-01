import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getWikiArticles } from "@/lib/notion";

export const metadata: Metadata = pageMeta(
    "/docs",
    "SolQuant Indicators | Documentation",
    "Welcome to the technical authority hub. Decode market mechanics with our high-precision technical analysis tools.",
);

export default async function DocsPage() {
    const articles = await getWikiArticles();

    return (
        <div className="prose prose-invert max-w-none">
            <h1 className="text-4xl tracking-tight mb-4">indicators</h1>
            <p className="text-xl text-gray-400 font-mono mb-8">
                We decode market mechanics before we explain settings.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {articles.map((article: any) => {
                    const itemCategories = article.categories || [article.category || "General"];
                    const isPrecision = itemCategories.some((cat: string) => cat.includes('Precision'));
                    const isLiquidation = itemCategories.some((cat: string) => cat.includes('Liquidation'));
                    const pillColor = isPrecision
                        ? 'bg-[#6b4785] text-white'
                        : isLiquidation
                            ? 'bg-[#987a38] text-white'
                            : 'bg-white/10 text-gray-300';

                    return (
                        <Link key={article.id} href={`/docs/${article.slug}`} className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300">
                            {(article.screenshotUrl || article.imageUrl) && (
                                <div className="w-full h-40 bg-black relative border-b border-white/5 overflow-hidden">
                                    <img src={article.screenshotUrl || article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                </div>
                            )}
                            <div className="p-5 flex flex-col flex-grow">
                                <p className="font-bold text-lg text-white flex items-center mb-2 group-hover:text-[#e0a82e] transition-colors">
                                    {article.title}
                                </p>
                                <p className="text-sm font-mono text-gray-400 mb-4 flex-grow leading-relaxed line-clamp-2">
                                    {article.hook || article.summary || "Select to view detailed mechanics and configuration."}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {itemCategories.map((cat: string) => {
                                        const isPrecision = cat.includes('Precision');
                                        const isLiquidation = cat.includes('Liquidation');
                                        const isTrader = cat === 'Trader';
                                        const isProTrader = cat === 'Pro Trader';
                                        
                                        const pillColor = isPrecision
                                            ? 'bg-[#6b4785]/20 text-[#d1b3e0] border border-[#6b4785]/40'
                                            : isLiquidation
                                                ? 'bg-[#987a38]/20 text-[#e0c085] border border-[#987a38]/40'
                                                : isTrader
                                                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                                    : isProTrader
                                                        ? 'bg-solquant-gold/10 text-solquant-gold border border-solquant-gold/20'
                                                        : 'bg-white/5 text-gray-400 border border-white/10';

                                        return (
                                            <span key={cat} className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded ${pillColor}`}>
                                                {cat}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
