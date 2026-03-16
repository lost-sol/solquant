'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';

const links = [
    { label: 'home', href: '/' },
    { label: 'indicators', href: '/docs' },
    { label: 'strategies', href: '/strategies' },
    { label: 'education', href: '/education' },
];

export function Header() {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname?.startsWith(href);
    };

    React.useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    // Close mobile menu on route change
    React.useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <header
            className={cn(
                'sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300',
                scrolled && !open
                    ? 'bg-[#050505]/95 backdrop-blur-md border-white/5 shadow-lg'
                    : open
                        ? 'bg-[#050505]'
                        : 'bg-[#050505]/80 backdrop-blur-sm',
            )}
        >
            <nav className="container mx-auto flex h-16 w-full items-center justify-between px-6">
                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                >
                    <Image
                        src="/images/logo.png"
                        alt="SolQuant Logo"
                        width={36}
                        height={36}
                        className="object-contain"
                    />
                    <span className="font-mono text-xl font-bold tracking-tighter text-solquant-gold">
                        solquant
                    </span>
                </a>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-1">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                'wireframe-text text-sm px-3 py-2 rounded-md transition-colors',
                                isActive(link.href)
                                    ? 'text-solquant-gold font-bold'
                                    : 'text-gray-400 hover:text-solquant-gold hover:bg-white/5',
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Social icons */}
                    <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
                        <a
                            href="https://x.com/Sol_Quant"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                            aria-label="Follow us on X"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                        <button
                            disabled
                            className="text-gray-400 opacity-30 cursor-not-allowed"
                            aria-label="Discord (Coming Soon)"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                            </svg>
                        </button>
                        <a
                            href="https://www.tradingview.com/u/lost_sol_/#published-scripts"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                            aria-label="View our scripts on TradingView"
                        >
                            <svg width="24" height="24" viewBox="20 50 140 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M115.055 72.5C115.055 79.8638 109.086 85.8333 101.722 85.8333C94.3583 85.8333 88.3888 79.8638 88.3888 72.5C88.3888 65.1362 94.3583 59.1667 101.722 59.1667C109.086 59.1667 115.055 65.1362 115.055 72.5ZM81.9999 59.7778H28.6667L28.6665 86.4444H55.3332V125.556H81.9999V59.7778ZM128.755 59.7778H159.333L131.778 125.556H101.111L128.755 59.7778Z" fill="currentColor" />
                            </svg>
                        </a>
                    </div>

                    {/* CTA */}
                    <Button size="sm" className="ml-2" asChild>
                        <Link href="/#suites">
                            get started
                        </Link>
                    </Button>
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-white/5 text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                    aria-label="Toggle menu"
                >
                    <MenuToggleIcon open={open} className="size-5" duration={300} />
                </button>
            </nav>

            {/* Mobile menu overlay */}
            <div
                className={cn(
                    'fixed top-16 right-0 bottom-0 left-0 z-40 bg-[#050505]/98 backdrop-blur-md flex flex-col md:hidden border-t border-white/5',
                    open ? 'block' : 'hidden',
                )}
            >
                <div
                    data-slot={open ? 'open' : 'closed'}
                    className="data-[slot=open]:animate-in data-[slot=open]:fade-in data-[slot=closed]:animate-out data-[slot=closed]:fade-out flex h-full flex-col justify-between p-6 gap-4"
                >
                    <div className="flex flex-col gap-1 pt-4">
                        {links.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    'wireframe-text text-base px-4 py-4 rounded-xl transition-colors border',
                                    isActive(link.href)
                                        ? 'text-solquant-gold border-solquant-gold/20 bg-solquant-gold/5'
                                        : 'text-gray-400 border-transparent hover:text-solquant-gold hover:bg-white/5',
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3 pb-4">
                        {/* Social icons row */}
                        <div className="flex items-center gap-4 justify-center pb-2">
                            <a href="https://x.com/Sol_Quant" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="X">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                            </a>
                            <a href="https://www.tradingview.com/u/lost_sol_/#published-scripts" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="TradingView">
                                <svg width="26" height="26" viewBox="20 50 140 85" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M115.055 72.5C115.055 79.8638 109.086 85.8333 101.722 85.8333C94.3583 85.8333 88.3888 79.8638 88.3888 72.5C88.3888 65.1362 94.3583 59.1667 101.722 59.1667C109.086 59.1667 115.055 65.1362 115.055 72.5ZM81.9999 59.7778H28.6667L28.6665 86.4444H55.3332V125.556H81.9999V59.7778ZM128.755 59.7778H159.333L131.778 125.556H101.111L128.755 59.7778Z" fill="currentColor" /></svg>
                            </a>
                        </div>
                            <Button size="lg" className="w-full" asChild>
                                <Link
                                    href="/#suites"
                                    onClick={() => setOpen(false)}
                                    className="gap-2"
                                >
                                    get started
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
