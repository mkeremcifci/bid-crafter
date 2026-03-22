"use client";

import Button from "@/components/ui/Button";

export default function PostsError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex min-h-[60vh] items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20">
                    <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Failed to Load Posts</h2>
                    <p className="text-slate-400 text-sm">
                        {error.message || "We couldn't fetch the posts. Please try again."}
                    </p>
                </div>
                <Button onClick={reset} variant="secondary">
                    Retry
                </Button>
            </div>
        </div>
    );
}
