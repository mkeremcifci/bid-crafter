import type { Metadata } from "next";
import { getPosts } from "@/lib/api";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
    title: "Posts",
    description:
        "Browse our latest articles and insights on web development, performance optimization, and modern architecture patterns.",
    openGraph: {
        title: "Posts",
        description: "Browse our latest articles and insights.",
    },
};

export default async function PostsPage() {
    const posts = await getPosts();

    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            {/* Page Header */}
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-3">
                    Latest Articles
                </p>
                <h1 className="text-3xl font-bold text-white sm:text-4xl">
                    Posts &amp; Insights
                </h1>
                <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                    Fetched via React Server Components with ISR caching — zero client-side JavaScript for this page.
                </p>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <Card
                        key={post.id}
                        title={post.title}
                        description={post.body}
                        href={`/posts/${post.id}`}
                        tag={`Post #${post.id}`}
                    />
                ))}
            </div>
        </section>
    );
}
