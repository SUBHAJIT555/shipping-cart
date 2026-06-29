"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterFormData } from "@/lib/schemas";
import { cn } from "@/lib/utils";

const Newsletter = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("formType", "newsletter");
      formData.append("email", data.email);

      const res = await fetch("/api/submit.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to subscribe");
      }

      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="swiss-newsletter">
      <div className="swiss-newsletter__inner">
        <div className="swiss-newsletter__panel">
          <div className="swiss-newsletter__copy">
            <span className="swiss-newsletter__label">Newsletter</span>
            <h2 className="swiss-newsletter__title">
              Don&apos;t miss the latest trends &amp; offers
            </h2>
            <p className="swiss-newsletter__text">
              Get deals, new arrivals, and updates delivered to your inbox. No
              spam — unsubscribe anytime.
            </p>
          </div>

          <div className="swiss-newsletter__form">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="swiss-newsletter__field-row">
                <div className="swiss-newsletter__input-wrap">
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      "swiss-newsletter__input",
                      errors.email && "swiss-newsletter__input--error"
                    )}
                    {...register("email")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={cn(
                    "swiss-newsletter__submit",
                    success && "is-success"
                  )}
                >
                  {submitting
                    ? "Subscribing..."
                    : success
                      ? "Subscribed"
                      : "Subscribe"}
                </button>
              </div>

              {errors.email && (
                <p className="swiss-newsletter__field-error">
                  {errors.email.message}
                </p>
              )}

              {error && (
                <p className="swiss-newsletter__message swiss-newsletter__message--error">
                  {error}
                </p>
              )}
              {success && (
                <p className="swiss-newsletter__message swiss-newsletter__message--success">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
