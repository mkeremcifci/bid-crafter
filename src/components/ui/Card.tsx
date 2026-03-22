import Link from "next/link";

interface CardProps {
    title: string;
    description: string;
    href?: string;
    tag?: string;
}

export default function Card({ title, description, href, tag }: CardProps) {
    const content = (
        <div
            className="
        group relative overflow-hidden rounded-2xl
        bg-white/5 border border-white/10 backdrop-blur-md
        p-6 transition-all duration-300 ease-out
        hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/10
        hover:-translate-y-1
      "
        >
            {/* Gradient hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                {tag && (
                    <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 rounded-full">
                        {tag}
                    </span>
                )}
                <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {description}
                </p>
            </div>

            {href && (
                <div className="relative z-10 mt-4 flex items-center text-indigo-400 text-sm font-medium group-hover:text-indigo-300 transition-colors">
                    Read more
                    <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            )}
        </div>
    );

    if (href) {
        return <Link href={href}>{content}</Link>;
    }

    return content;
}
