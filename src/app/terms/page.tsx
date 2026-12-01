import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = pageMeta(
    "/terms",
    "Terms of Service | SolQuant",
    "SolQuant terms of service and risk disclaimers for our TradingView indicators and strategy research. Not financial advice.",
);

export default function TermsPage() {
    return <PolicyPage slug="terms" />;
}
