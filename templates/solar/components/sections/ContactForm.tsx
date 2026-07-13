"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  property: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  service: services[0].title,
  property: "Residential",
  message: "",
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address.";
  if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
  if (f.message.trim().length < 10) e.message = "Tell us a little more (10+ characters).";
  return e;
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("submitting");
    // UI-only: simulate a network request. Wire to Convex / an API route later.
    setTimeout(() => setStatus("done"), 1100);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[420px] flex-col items-center justify-center rounded-4xl border border-ink/[0.07] bg-white p-10 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white"
            >
              <Check className="h-8 w-8" />
            </motion.span>
            <h3 className="mt-6 font-display text-2xl font-light text-ink">Thanks, {fields.name.split(" ")[0]}!</h3>
            <p className="mt-3 max-w-sm text-ink/60">
              Your request is in. An energy specialist will reach out within 24 hours with your
              personalized savings estimate.
            </p>
            <button
              onClick={() => {
                setFields(EMPTY);
                setStatus("idle");
              }}
              className="btn-ghost mt-7"
            >
              Send another request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="rounded-4xl border border-ink/[0.07] bg-white p-7 shadow-soft sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input
                  value={fields.name}
                  onChange={set("name")}
                  placeholder="Jane Cooper"
                  className={inputCls(!!errors.name)}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={fields.email}
                  onChange={set("email")}
                  placeholder="jane@email.com"
                  className={inputCls(!!errors.email)}
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  value={fields.phone}
                  onChange={set("phone")}
                  placeholder="(555) 012-3456"
                  className={inputCls(!!errors.phone)}
                />
              </Field>
              <Field label="Property type">
                <select value={fields.property} onChange={set("property")} className={inputCls(false)}>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Agricultural</option>
                  <option>Community / Municipal</option>
                </select>
              </Field>
              <Field label="I'm interested in" className="sm:col-span-2">
                <select value={fields.service} onChange={set("service")} className={inputCls(false)}>
                  {services.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                </select>
              </Field>
              <Field label="Tell us about your project" error={errors.message} className="sm:col-span-2">
                <textarea
                  value={fields.message}
                  onChange={set("message")}
                  rows={4}
                  placeholder="Roof type, average monthly bill, goals…"
                  className={cn(inputCls(!!errors.message), "resize-none")}
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-accent mt-7 w-full text-base disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  Sending… <Loader2 className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  Request my free quote <ArrowUpRight className="h-5 w-5" />
                </>
              )}
            </button>
            <p className="mt-4 text-center text-xs text-ink/45">
              No spam, ever. We&rsquo;ll only use your details to prepare your estimate.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium text-ink/70">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-accent-600">{error}</span>}
    </label>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-2xl border bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 transition-colors focus:outline-none focus:ring-2",
    hasError
      ? "border-accent/50 focus:ring-accent/30"
      : "border-ink/10 focus:border-ink/30 focus:ring-ink/10"
  );
}
