import type { Metadata } from "next";

export const SITE_URL = "https://solquant.xyz";
export const SITE_TITLE = "SolQuant | Stop Guessing. Start Seeing.";
export const SITE_DESCRIPTION = "High-precision tools for traders who want to see the market's wireframe—the hidden structure of volume, leverage, and time.";

// Next.js replaces (does not merge) a parent's openGraph object, so pages spread this
// to keep siteName, locale and the default image when they set their own title/url.
export const siteOpenGraph = {
    siteName: "SolQuant",
    locale: "en_US",
    type: "website" as const,
    images: [{ url: "/images/twitter-header.png", width: 1500, height: 500, alt: "SolQuant" }],
};

// Canonical + og:url for a route. Every page must set its own canonical; the root
// layout deliberately sets none (it used to point every page at the homepage).
export function pageMeta(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { ...siteOpenGraph, title, description, url: path },
        twitter: { card: "summary_large_image", title, description, creator: "@Sol_Quant", images: ["/images/twitter-header.png"] },
    };
}

export const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "SolQuant",
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/icon.png`,
            description: SITE_DESCRIPTION,
            sameAs: [
                "https://x.com/Sol_Quant",
                "https://www.tradingview.com/u/lost_sol_/",
                "https://whop.com/solquant/",
            ],
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: "SolQuant",
            publisher: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en",
        },
    ],
};
