export interface FAQItem {
    question: string;
    answer: string;
}

export const faqData: FAQItem[] = [
    {
        question: "How do I get access to the indicators on TradingView?",
        answer: "After completing your purchase, you will be prompted to provide your TradingView username. Within 24 hours (usually much faster), our team will grant you \"Invite-Only\" access. You will find the indicators under the \"Invite-only scripts\" tab in your TradingView."
    },
    {
        question: "Do these indicators work on the free version of TradingView?",
        answer: "Yes. All SolQuant indicators are optimized to work on the free, \"Basic\" version of TradingView. However, please note that TradingView's free plan limits the number of indicators you can have on a single chart at once."
    },
    {
        question: "Is this a \"buy/sell\" signal service?",
        answer: "No. SolQuant is a technical analysis suite designed for traders who want to understand market structure and institutional liquidity. While our Liquidation Visualizer provides \"Sweep\" labels for potential entries, these are meant to be used as part of a strategy."
    },
    {
        question: "Does the Liquidation Visualizer work for all coins?",
        answer: "The Liquidation Visualizer is most effective on high-volume assets with significant leverage activity, such as BTC, ETH, and major altcoins (SOL, JUP, etc.). It works by aggregating data from major exchanges like Binance, OKX, and Bybit."
    },
    {
        question: "Is there a refund policy?",
        answer: "Because this is a digital software product that provides immediate access to proprietary code and intellectual property, we do not offer refunds. We recommend reviewing our documentation and daily chart previews on X before subscribing."
    }
];

export const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
};
