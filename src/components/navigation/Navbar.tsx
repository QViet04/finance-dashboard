"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Wallet, TrendingUp, Bitcoin, PiggyBank } from "lucide-react";

const navItems = [
    { href: "/savings", label: "Savings", icon: PiggyBank },
    { href: "/bonds", label: "Bonds", icon: Wallet },
    { href: "/index-funds", label: "Index Funds", icon: TrendingUp },
    { href: "/crypto", label: "Crypto", icon: Bitcoin },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center px-4">
                <Link href="/" className="mr-8 flex items-center space-x-2">
                    <LayoutDashboard className="h-6 w-6" />
                    <span className="hidden font-bold sm:inline-block">FinanceDash</span>
                </Link>
                <div className="flex items-center space-x-4 text-sm font-medium">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center transition-colors hover:text-foreground/80",
                                pathname === item.href ? "text-foreground font-bold" : "text-foreground/60"
                            )}
                        >
                            <item.icon className="mr-2 h-4 w-4" />
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
