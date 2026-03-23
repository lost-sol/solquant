"use client";

import { usePathname } from "next/navigation";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function AnimatedBackground() {
    const pathname = usePathname();
    if (pathname !== "/") return null;

    return (
        <div className="absolute left-0 w-full bottom-0 z-[-1] pointer-events-none opacity-60 mix-blend-screen" style={{ top: 800 }}>
            <NeuralBackground
                color="#D4AF37"
                trailOpacity={0.1}
                particleCount={600}
                speed={0.8}
            />
        </div>
    );
}
