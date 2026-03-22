export const SITE_NAME = "BidCrafter";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bidcrafter.com";
export const SITE_DESCRIPTION =
    "A high-performance, SEO-friendly platform built with Next.js, React Server Components, and modern web standards.";

export const SOCIAL_LINKS = {
    twitter: "https://twitter.com/bidcrafter",
    github: "https://github.com/bidcrafter",
    linkedin: "https://linkedin.com/company/bidcrafter",
} as const;

export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Posts", href: "/posts" },
    { label: "Contact", href: "/contact" },
    { label: "Dashboard", href: "/dashboard" },
] as const;

export const AUTH_LINKS = {
    login: { label: "Sign In", href: "/login" },
    register: { label: "Sign Up", href: "/register" },
} as const;
