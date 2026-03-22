export default function Loading() {
    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-indigo-500" />
                <p className="text-sm text-slate-400 animate-pulse">Loading...</p>
            </div>
        </div>
    );
}
