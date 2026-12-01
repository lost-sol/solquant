import ExplorerCard from "@/components/explorer/ExplorerCard";
import manifest from "@/data/backtest-explorer/manifest.json";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  alternates: { canonical: "/strategies" },
  title: "Strategy Explorer | SolQuant",
  description: "Explore institutional-grade quantitative trading strategies with full transparency. Detailed backtest performance across 15+ tokens including SOL, ETH, and BTC.",
  openGraph: {
    title: "Strategy Explorer | SolQuant",
    description: "Explore institutional-grade quantitative trading strategies with full transparency.",
    type: "website",
    url: "/strategies",
    images: [
      {
        url: "/images/notion/3202e378-b76a-804b-859e-f9696f2626b5_b441b5c5-og.jpg", // Using Mean Reversion as the featured explorer image
        width: 1200,
        height: 630,
        alt: "SolQuant Strategy Explorer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strategy Explorer | SolQuant",
    description: "Explore institutional-grade quantitative trading strategies with full transparency.",
    images: ["/images/notion/3202e378-b76a-804b-859e-f9696f2626b5_b441b5c5-og.jpg"],
  },
};

export default function StrategiesPage() {
  const strategies = manifest.strategies;

  return (
    <div className="flex flex-col items-center min-h-screen text-foreground px-6 py-24 pb-32">
      <div className="max-w-7xl w-full space-y-16">
        {/* Header */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">


          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
            Strategy <span className="text-solquant-gold">Explorer</span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed">
            Deep-dive into backtested performance across tokens, parameters, and market conditions.
            Full transparency on returns, drawdowns, and individual trades.
          </p>

          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span>{strategies.length} Strategies</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
              <span>{new Set(strategies.flatMap((s) => s.tokens)).size} Tokens</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-solquant-gold"></div>
              <span>Updated {new Date(manifest.generated_at).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-6 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="ghost" size="lg" asChild>
                <Link
                  href="/education/connecting-tradingview-strategies-to-automation-platforms"
                  className="group gap-2"
                >
                  <span>How to automate these strategies</span>
                  <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Button>

              <Button size="lg" asChild>
                <Link
                  href="https://whop.com/solquant/strategist-d2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group gap-2"
                >
                  <span>Subscribe via Whop</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </Button>
            </div>
            
            <p className="text-[10px] text-gray-500 font-medium leading-relaxed text-center max-w-md">
              By clicking, you will be redirected to our secure store on Whop. Your purchase is subject to our <Link href="/terms" className="text-gray-400 underline hover:text-solquant-gold transition-colors">Terms of Service</Link> and <Link href="/privacy" className="text-gray-400 underline hover:text-solquant-gold transition-colors">Privacy Policy</Link>.
            </p>
          </div>
        </div>

        {/* Strategy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strategies.map((strategy) => (
            <ExplorerCard key={strategy.id} strategy={strategy} />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="text-center text-xs text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Past performance does not guarantee future results. All data shown is from historical backtests, not live trading.
          Strategies are in active development and parameters may change.
        </div>
      </div>
    </div>
  );
}
