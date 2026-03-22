import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

interface PostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(Number(slug));

    if (!post) {
        return { title: "Post Not Found" };
    }

    return {
        title: post.title,
        description: post.body.slice(0, 160),
        openGraph: {
            title: post.title,
            description: post.body.slice(0, 160),
            type: "article",
            url: `${SITE_URL}/posts/${post.id}`,
            images: [
                {
                    url: `/og-image.png`,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.body.slice(0, 160),
        },
        alternates: {
            canonical: `${SITE_URL}/posts/${post.id}`,
        },
    };
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = await getPost(Number(slug));

    if (!post) {
        notFound();
    }

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.body.slice(0, 160),
        url: `${SITE_URL}/posts/${post.id}`,
        author: {
            "@type": "Organization",
            name: SITE_NAME,
        },
        publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo.png`,
            },
        },
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
    };

    return (
        <>
            <JsonLd data={articleJsonLd} />

            <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                {/* Back link */}
                <Link
                    href="/posts"
                    className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
                >
                    <svg className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Posts
                </Link>

                {/* Post Header */}
                <header className="mb-10">
                    <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 rounded-full">
                        Article #{post.id}
                    </span>
                    <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight capitalize">
                        {post.title}
                    </h1>
                    <div className="mt-4 flex items-center gap-3 text-sm text-slate-400">
                        <span>By {SITE_NAME} Team</span>
                        <span className="h-1 w-1 rounded-full bg-slate-600" />
                        <time>{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
                    </div>
                </header>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

                {/* Post Body */}
                <div className="prose prose-invert prose-slate max-w-none">
                    <p className="text-lg leading-relaxed text-slate-300">
                        {post.body}
                    </p>
                    {/* Extended content for demo purposes */}
                    <p className="text-lg leading-relaxed text-slate-300 mt-6">
                        This page demonstrates dynamic metadata generation via <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm font-mono">generateMetadata()</code>,
                        JSON-LD structured data for search engines, and server-side data fetching with ISR caching.
                        The entire page is a React Server Component — zero JavaScript is shipped to the client.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-300 mt-6">
                        View the page source to see the <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm font-mono">&lt;script type=&quot;application/ld+json&quot;&gt;</code> tag
                        with the Article schema, and the <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm font-mono">&lt;meta&gt;</code> tags for OpenGraph and Twitter cards in the document head.
                    </p>
                </div>
            </article>
        </>
    );
}
