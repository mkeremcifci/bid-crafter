"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, AUTH_LINKS, SITE_NAME } from "@/lib/constants";
import { signOut } from "@/actions/auth";
import Button from "@/components/ui/Button";

interface HeaderClientProps {
  user: {
    email: string;
    name: string;
  } | null;
}

export default function HeaderClient({ user }: HeaderClientProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 transition-shadow group-hover:shadow-indigo-500/40">
            <span className="text-sm font-bold text-white">B</span>
          </div>
          <span className="text-lg font-bold text-white tracking-tight">
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth Actions */}
          <div className="ml-2 pl-2 border-l border-white/10 flex items-center gap-1">
            {user ? (
              <>
                <span className="text-sm text-slate-400 mr-2 hidden lg:block">
                  {user.email}
                </span>
                <form action={signOut}>
                  <Button type="submit" variant="ghost" size="sm">
                    Sign Out
                  </Button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href={AUTH_LINKS.login.href}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-white/10"
                >
                  {AUTH_LINKS.login.label}
                </Link>
                <Link href={AUTH_LINKS.register.href}>
                  <Button size="sm">{AUTH_LINKS.register.label}</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden rounded-lg p-2 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl" aria-label="Mobile navigation">
          <div className="space-y-1 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Auth Actions */}
            <div className="pt-2 mt-2 border-t border-white/10 space-y-1">
              {user ? (
                <>
                  <p className="px-4 py-2 text-sm text-slate-500">{user.email}</p>
                  <form action={signOut}>
                    <button
                      type="submit"
                      className="block w-full text-left rounded-lg px-4 py-2.5 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href={AUTH_LINKS.login.href}
                    className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {AUTH_LINKS.login.label}
                  </Link>
                  <Link
                    href={AUTH_LINKS.register.href}
                    className="block rounded-lg px-4 py-2.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 hover:bg-white/10 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {AUTH_LINKS.register.label}
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
