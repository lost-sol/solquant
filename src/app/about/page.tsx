import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = pageMeta(
    "/about",
    "About SolQuant",
    "Learn about SolQuant—how we build high-precision tools for traders to see the market's true skeleton.",
);

export default function AboutPage() {
    return <PolicyPage slug="about" />;
}
