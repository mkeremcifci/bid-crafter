"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitContactForm } from "@/actions/contact";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import type { ContactFormState } from "@/types";

const initialState: ContactFormState = {
    success: false,
    message: "",
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" isLoading={pending} className="w-full sm:w-auto">
            {pending ? "Sending..." : "Send Message"}
        </Button>
    );
}

export default function ContactForm() {
    const [state, formAction] = useActionState(submitContactForm, initialState);

    return (
        <form action={formAction} className="space-y-6">
            {/* Success Message */}
            {state.success && (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                    <div className="flex items-center gap-3">
                        <svg className="h-5 w-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-emerald-300">{state.message}</p>
                    </div>
                </div>
            )}

            {/* Error Banner */}
            {!state.success && state.message && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
                    <p className="text-sm text-red-300">{state.message}</p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input
                    label="Name"
                    name="name"
                    placeholder="John Doe"
                    error={state.errors?.name?.[0]}
                    required
                />
                <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    error={state.errors?.email?.[0]}
                    required
                />
            </div>

            <Textarea
                label="Message"
                name="message"
                placeholder="Tell us about your project..."
                rows={5}
                error={state.errors?.message?.[0]}
                required
            />

            <SubmitButton />
        </form>
    );
}
