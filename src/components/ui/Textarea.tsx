import { forwardRef, TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, id, className = "", ...props }, ref) => {
        const textareaId = id || label.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className="space-y-1.5">
                <label
                    htmlFor={textareaId}
                    className="block text-sm font-medium text-slate-300"
                >
                    {label}
                </label>
                <textarea
                    ref={ref}
                    id={textareaId}
                    className={`
            w-full rounded-xl border bg-white/5 px-4 py-3
            text-white placeholder-slate-500
            backdrop-blur-sm transition-all duration-200 resize-y min-h-[120px]
            focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50
            ${error
                            ? "border-red-500/50 focus:ring-red-500/50 focus:border-red-500/50"
                            : "border-white/10 hover:border-white/20"
                        }
            ${className}
          `}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={error ? `${textareaId}-error` : undefined}
                    {...props}
                />
                {error && (
                    <p id={`${textareaId}-error`} className="text-sm text-red-400" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";
export default Textarea;
