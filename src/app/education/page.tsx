import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { getEducationArticles } from "@/lib/notion";

export const metadata: Metadata = pageMeta(
    "/education",
    "Trading Education & Best Practices | SolQuant",
    "Master the psychological and mechanical edge required for professional trading. Explore our trading education articles.",
);

export default async function EducationPage() {
    const articles = await getEducationArticles();

    return (
        <div className="prose prose-invert max-w-none">
            <h1 className="text-4xl tracking-tight mb-4">education</h1>
            <p className="text-xl text-gray-400 font-mono mb-8">
                The psychological and mechanical edge required for professional trading.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {articles.map((article: any) => (
                    <Link key={article.id} href={`/education/${article.slug}`} className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300">
                        {article.imageUrl && (
                            <div className="w-full h-40 bg-black relative border-b border-white/5 overflow-hidden">
                                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            </div>
                        )}
                        <div className="p-5 flex flex-col flex-grow">
                            <p className="font-bold text-lg text-white mb-2 group-hover:text-[#e0a82e] transition-colors">
                                {article.title}
                            </p>
                            <p className="text-sm font-mono text-gray-400 mb-4 flex-grow leading-relaxed line-clamp-2">
                                {article.summary || "Select to learn more about this best practice."}
                            </p>

                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
