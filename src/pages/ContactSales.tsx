import { ArrowBigRightDashIcon, HandshakeIcon, Loader2 } from "lucide-react";
import { useState, FormEvent } from "react";

type FormData = {
    name: string;
    company: string;
    email: string;
    phone: string;
    message: string;
};

const initialData: FormData = {
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
};

function validateEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactSales(): JSX.Element {
    const [data, setData] = useState<FormData>(initialData);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    function handleChange<K extends keyof FormData>(key: K, value: string) {
        setData((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
        setMessage(null);
    }

    function validateAll(): boolean {
        const next: Partial<Record<keyof FormData, string>> = {};
        if (!data.name.trim()) next.name = "Full name is required.";
        if (!data.company.trim()) next.company = "Company is required.";
        if (!validateEmail(data.email.trim())) next.email = "A valid email is required.";
        if (!data.message.trim()) next.message = "Please include a short description of what you're looking for.";
        setErrors(next);
        return Object.keys(next).length === 0;
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (submitting) return;
        if (!validateAll()) return;

        setSubmitting(true);
        setMessage(null);

        try {
            await new Promise((r) => setTimeout(r, 2000)); // TODO: Simulate network delay
            // TODO: Replace with actual API endpoint
            const res = await fetch("/api/contact-sales", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const payload = await res.json().catch(() => null);
                throw new Error(payload?.message || "Failed to submit. Please try again.");
            }

            setMessage({ type: "success", text: "Thanks! Your request has been sent. Our sales team will reach out soon." });
            setData(initialData);
        } catch (err: any) {
            setMessage({ type: "error", text: err?.message || "Unable to send request." });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="max-w-3xl mx-auto mt-12 p-6 font-sans text-slate-900">
            <div className="bg-white border border-gray-200 rounded-xl p-7 shadow-lg">
                <header className="mb-4">
                    <h1 className="m-0 text-2xl font-semibold text-slate-900">Contact Sales</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Tell us about your needs and we'll connect you with the right person.
                    </p>
                </header>

                {/* Sales info section */}
                <div className="mb-6 grid gap-3 sm:grid-cols-2">
                    <div className="bg-slate-50 border border-gray-100 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-slate-700">Sales contact</h3>
                        <p className="text-sm text-slate-500 mt-2">
                            Email:
                            <a
                                href="mailto:sales@propchain.example"
                                className="ml-1 text-indigo-600 hover:underline"
                            >
                                sales@propchain.example
                            </a>
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                            Phone:
                            <a href="tel:+15555550123" className="ml-1 text-indigo-600 hover:underline">
                                +1 (555) 555-0123
                            </a>
                        </p>
                    </div>

                    <div className="bg-slate-50 border border-gray-100 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-slate-700">Schedule a demo</h3>
                        <p className="text-sm text-slate-500 mt-2">
                            Prefer a walkthrough? Book a 30-minute demo and we'll tailor it to your needs.
                        </p>
                        <a
                            href="/book-demo"
                            className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded"
                        >
                            Book demo <ArrowBigRightDashIcon className="h-4 w-4" />
                        </a>
                    </div>

                    <div className="bg-slate-50 border border-gray-100 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-slate-700">Company</h3>
                        <div className="mt-2 text-sm text-slate-500">
                            <p>PropChain Inc.</p>
                            <p className="mt-1">123 Market St, Suite 400</p>
                            <p>San Francisco, CA 94103</p>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-3">
                            <a
                                href="/about"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
                            >
                                Company profile
                            </a>
                            <a
                                href="/support"
                                className="w-fit flex items-center gap-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 px-3 py-2 rounded"
                            >
                                Support <HandshakeIcon />
                            </a>
                        </div>

                        <p className="text-xs text-slate-400 mt-3">Office hours: Mon–Fri, 9am–6pm PT</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 grid gap-3" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col">
                            <label htmlFor="name" className="text-xs font-semibold text-slate-600 mb-1">
                                Full name
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                className="h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Jane Doe"
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? "name-error" : undefined}
                            />
                            {errors.name && (
                                <div id="name-error" role="alert" className="text-sm text-red-500 mt-1">
                                    {errors.name}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="company" className="text-xs font-semibold text-slate-600 mb-1">
                                Company
                            </label>
                            <input
                                id="company"
                                name="company"
                                value={data.company}
                                onChange={(e) => handleChange("company", e.target.value)}
                                className="h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Awesome, Inc."
                                aria-invalid={!!errors.company}
                                aria-describedby={errors.company ? "company-error" : undefined}
                            />
                            {errors.company && (
                                <div id="company-error" role="alert" className="text-sm text-red-500 mt-1">
                                    {errors.company}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col">
                            <label htmlFor="email" className="text-xs font-semibold text-slate-600 mb-1">
                                Business email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                className="h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="jane@company.com"
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? "email-error" : undefined}
                            />
                            {errors.email && (
                                <div id="email-error" role="alert" className="text-sm text-red-500 mt-1">
                                    {errors.email}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="phone" className="text-xs font-semibold text-slate-600 mb-1">
                                Phone (optional)
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                value={data.phone}
                                onChange={(e) => handleChange("phone", e.target.value)}
                                className="h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="+1 (555) 555-5555"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="message" className="text-xs font-semibold text-slate-600 mb-1">
                            How can we help?
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={data.message}
                            onChange={(e) => handleChange("message", e.target.value)}
                            className="min-h-[120px] h-32 px-3 py-2 rounded-md border border-gray-200 text-sm resize-y outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Tell us about your use case, timeline, and any requirements."
                            aria-invalid={!!errors.message}
                            aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                            <div id="message-error" role="alert" className="text-sm text-red-500 mt-1">
                                {errors.message}
                            </div>
                        )}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                        <div>
                            <div className="text-sm text-slate-500">We'll typically respond within 1-2 business days.</div>
                            <div aria-live="polite" className="mt-1">
                                {message && message.type === "success" && (
                                    <div className="text-sm text-green-600">{message.text}</div>
                                )}
                                {message && message.type === "error" && (
                                    <div className="text-sm text-red-500">{message.text}</div>
                                )}
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`flex gap-1 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${submitting ? "cursor-not-allowed" : ""}`}
                            disabled={submitting}
                        >
                            {submitting ? <>Sending <Loader2 className="animate-spin" /></> : <>Contact Sales <ArrowBigRightDashIcon /></>}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
