"use client";

import { usePathname } from "next/navigation";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function AnimatedBackground() {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const topOffset = isHome ? 800 : 0;

    return (
        <div
            style={{ top: topOffset }}
            className="absolute left-0 w-full bottom-0 z-[-1] pointer-events-none opacity-60 mix-blend-screen"
        >
            <NeuralBackground
                color="#D4AF37"
                trailOpacity={0.1}
                particleCount={600}
                speed={0.8}
            />
        </div>
    );
}
