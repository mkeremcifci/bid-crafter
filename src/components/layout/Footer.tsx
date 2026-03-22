import Link from "next/link";
import { NAV_LINKS, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                                <span className="text-sm font-bold text-white">B</span>
                            </div>
                            <span className="text-lg font-bold text-white">{SITE_NAME}</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                            High-performance, SEO-friendly applications built with modern web technologies.
                        </p>
                    </div>

                    {/* Nav Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
                            Navigation
                        </h3>
                        <ul className="space-y-2">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
                            Connect
                        </h3>
                        <ul className="space-y-2">
                            {Object.entries(SOCIAL_LINKS).map(([name, url]) => (
                                <li key={name}>
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-slate-400 hover:text-white transition-colors capitalize"
                                    >
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-8 text-center">
                    <p className="text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
