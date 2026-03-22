"use server";

import { contactFormSchema } from "@/lib/schemas";
import type { ContactFormState } from "@/types";

export async function submitContactForm(
    prevState: ContactFormState,
    formData: FormData
): Promise<ContactFormState> {
    const rawData = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
    };

    // Validate with Zod
    const result = contactFormSchema.safeParse(rawData);

    if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        return {
            success: false,
            message: "Please fix the errors below.",
            errors: {
                name: fieldErrors.name,
                email: fieldErrors.email,
                message: fieldErrors.message,
            },
        };
    }

    // Simulate sending (replace with actual API/email service)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, you would:
    // - Send an email via Resend, SendGrid, etc.
    // - Store in a database
    // - Trigger a webhook

    console.log("Contact form submitted:", result.data);

    return {
        success: true,
        message: "Thank you! Your message has been sent successfully. We'll get back to you soon.",
    };
}
