import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getRoadmap } from "@/lib/notion";

export const metadata: Metadata = pageMeta(
    "/lab",
    "Lab | SolQuant",
    "Internal research, upcoming releases, and platform updates.",
);

function formatDate(dateStr: string) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    });
}

function Byline({ date }: { date: string }) {
    return (
        <div className="flex items-center gap-2 pt-4 mt-auto border-t border-white/5">
            <Image src="/images/logo.png" alt="SolQuant" width={16} height={16} className="opacity-50 rounded-full" />
            <span className="text-xs font-mono text-gray-500">SolQuant</span>
            {date && <span className="text-xs font-mono text-gray-600">· {date}</span>}
        </div>
    );
}

export default async function LabPage() {
    const roadmapItems = await getRoadmap();
    const [featured, ...rest] = roadmapItems;

    return (
        <div className="flex flex-col items-center min-h-screen text-foreground px-6 py-24">
            <section className="max-w-7xl w-full">

                {/* Header */}
                <div className="pb-10 mb-14 border-b border-white/10">
                    <h1 className="text-4xl tracking-tight mb-3">lab</h1>
                    <p className="text-xl text-gray-400 font-mono">
                        Internal research, upcoming releases, and platform updates.
                    </p>
                </div>

                {/* Featured post */}
                {featured && (() => {
                    const thumbnail = featured.previewImageUrls?.[0] ?? (featured.imageUrl !== '/images/logo.png' ? featured.imageUrl : null);
                    const preview = featured.previewParagraphs?.[0] ?? featured.description ?? "";
                    const date = featured.date ? formatDate(featured.date) : "";
                    return (
                        <Link
                            href={`/lab/${featured.slug}`}
                            className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300 mb-10"
                        >
                            {thumbnail && (
                                <div className="w-full h-72 bg-black border-b border-white/5 overflow-hidden">
                                    <img
                                        src={thumbnail}
                                        alt={featured.title}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                    />
                                </div>
                            )}
                            <div className="p-7 flex flex-col gap-3">
                                {featured.status && (
                                    <span className="text-xs font-mono text-solquant-gold/70 uppercase tracking-widest">{featured.status}</span>
                                )}
                                <p className="font-mono font-bold text-2xl text-white group-hover:text-[#e0a82e] transition-colors leading-snug">
                                    {featured.title}
                                </p>
                                {preview && (
                                    <p className="text-sm font-mono text-gray-400 leading-relaxed line-clamp-3 max-w-3xl">
                                        {preview}
                                    </p>
                                )}
                                <Byline date={date} />
                            </div>
                        </Link>
                    );
                })()}

                {/* 3-column grid */}
                {rest.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rest.map((item: any) => {
                            const thumbnail = item.previewImageUrls?.[0] ?? (item.imageUrl !== '/images/logo.png' ? item.imageUrl : null);
                            const preview = item.previewParagraphs?.[0] ?? item.description ?? "";
                            const date = item.date ? formatDate(item.date) : "";

                            return (
                                <Link
                                    key={item.id}
                                    href={`/lab/${item.slug}`}
                                    className="group flex flex-col bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 rounded-lg overflow-hidden transition-all duration-300"
                                >
                                    {thumbnail && (
                                        <div className="w-full h-40 bg-black border-b border-white/5 overflow-hidden">
                                            <img
                                                src={thumbnail}
                                                alt={item.title}
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                            />
                                        </div>
                                    )}
                                    <div className="p-5 flex flex-col flex-grow gap-1">
                                        {item.status && (
                                            <span className="text-xs font-mono text-solquant-gold/70 uppercase tracking-widest">{item.status}</span>
                                        )}
                                        <p className="font-mono font-bold text-base text-white group-hover:text-[#e0a82e] transition-colors leading-snug">
                                            {item.title}
                                        </p>
                                        <p className="text-sm font-mono text-gray-400 leading-relaxed line-clamp-2 flex-grow">
                                            {preview}
                                        </p>
                                        <Byline date={date} />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

            </section>
        </div>
    );
}
