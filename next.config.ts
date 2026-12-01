import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Thin Notion strategy pages duplicated by the backtest explorer pages.
    return [
      { source: "/strategies/liquidation-sweep", destination: "/strategies/explore/liquidation", permanent: true },
      { source: "/strategies/mean-reversion-mtf", destination: "/strategies/explore/mean-reversion", permanent: true },
    ];
  },
};

export default nextConfig;
