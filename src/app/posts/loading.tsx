import { CardSkeleton } from "@/components/ui/Skeleton";

export default function PostsLoading() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            {/* Header skeleton */}
            <div className="mb-12 text-center space-y-4">
                <div className="mx-auto h-4 w-32 animate-pulse rounded-lg bg-white/10" />
                <div className="mx-auto h-10 w-64 animate-pulse rounded-lg bg-white/10" />
                <div className="mx-auto h-5 w-96 animate-pulse rounded-lg bg-white/10" />
            </div>

            {/* Grid skeleton */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        </section>
    );
}
