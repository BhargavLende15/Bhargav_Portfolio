"use client";

import { personal } from "@/data/personal";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function Contact() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      company: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (payload?.fieldErrors) {
        for (const [field, message] of Object.entries(payload.fieldErrors)) {
          if (field === "name" || field === "email" || field === "message") {
            setError(field, { message });
          }
        }
      }

      if (!response.ok || !payload?.ok) {
        setStatus({
          type: "error",
          message: payload?.error || "The message could not be sent. Try again in a moment.",
        });
        return;
      }

      reset();
      setStatus({
        type: "success",
        message: "Message sent.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "The message could not be sent. Check your connection and try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-line px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <SectionHeading index="05" title="Contact" id="contact-heading" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div>
          <h3 className="text-4xl tracking-[-0.045em] text-ink sm:text-5xl">Start a conversation.</h3>
          <p className="mt-5 max-w-md text-sm leading-7 text-secondary sm:text-base">
            Write with a question, a role, or a project. Messages are delivered with Resend after the server
            environment variables are configured.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="mt-6 inline-block text-sm text-ink transition-colors hover:text-accent"
          >
            {personal.email}
          </a>
        </div>

        <form className="relative space-y-7" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
          </div>

          <div>
            <label htmlFor="name" className="text-[11px] uppercase tracking-[0.18em] text-muted">
              Full name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="mt-3 w-full border-b border-line bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
              placeholder="Your name"
              {...register("name")}
            />
            {errors.name ? (
              <p id="name-error" className="mt-2 text-sm text-accent" role="alert">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="email" className="text-[11px] uppercase tracking-[0.18em] text-muted">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="mt-3 w-full border-b border-line bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email ? (
              <p id="email-error" className="mt-2 text-sm text-accent" role="alert">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="message" className="text-[11px] uppercase tracking-[0.18em] text-muted">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="mt-3 w-full resize-y border-b border-line bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
              placeholder="What would you like to talk about?"
              {...register("message")}
            />
            {errors.message ? (
              <p id="message-error" className="mt-2 text-sm text-accent" role="alert">
                {errors.message.message}
              </p>
            ) : null}
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            whileHover={reduce || isSubmitting ? undefined : { y: -2 }}
            whileTap={reduce || isSubmitting ? undefined : { scale: 0.98 }}
          >
            {isSubmitting ? "Sending…" : "Send message"}
          </motion.button>

          {status.type === "success" ? (
            <p className="border-l border-accent pl-3 text-sm text-ink" role="status">
              {status.message}
            </p>
          ) : null}
          {status.type === "error" ? (
            <p className="border-l border-accent pl-3 text-sm text-secondary" role="alert">
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
