import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Get in touch with us. Send a message using our contact form powered by Next.js Server Actions with Zod validation.",
    openGraph: {
        title: "Contact Us",
        description: "Get in touch with us.",
    },
};

export default function ContactPage() {
    return (
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            {/* Page Header */}
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-3">
                    Get in Touch
                </p>
                <h1 className="text-3xl font-bold text-white sm:text-4xl">
                    Contact Us
                </h1>
                <p className="mt-4 text-lg text-slate-400">
                    Have a question or want to work together? Fill out the form below and we&apos;ll get back to you.
                </p>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8">
                <ContactForm />
            </div>

            {/* Info */}
            <p className="mt-6 text-center text-xs text-slate-500">
                This form uses Next.js Server Actions with Zod schema validation.
                All processing happens server-side with progressive enhancement.
            </p>
        </section>
    );
}
