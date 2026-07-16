"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/site-config";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter({ variant = "section" }: { variant?: "section" | "inline" }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please agree to receive updates.");
      return;
    }

    setStatus("loading");
    try {
      if (siteConfig.newsletterEndpoint) {
        const response = await fetch(siteConfig.newsletterEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        if (!response.ok) throw new Error("Subscription failed.");
      }
      setStatus("success");
      setMessage("Thanks for subscribing! You will receive updates from GCI.");
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again later.");
    }
  };

  const inputClass =
    variant === "section"
      ? "h-12 rounded-full border-white/20 bg-white/10 px-5 text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-accent"
      : "h-12 rounded-full";

  return (
    <div className={variant === "section" ? "rounded-3xl bg-primary p-8 text-primary-foreground md:p-12" : ""}>
      {variant === "section" && (
        <>
          <h3 className="font-heading text-2xl font-bold md:text-3xl">Stay in the loop</h3>
          <p className="mt-2 max-w-xl text-primary-foreground/80">
            Get updates on events, programs, and opportunities to make a difference.
          </p>
        </>
      )}
      <form onSubmit={handleSubmit} className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className={inputClass}
          aria-label="Email address"
        />
        <Button
          type="submit"
          disabled={status === "loading"}
          className="h-12 rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90 disabled:opacity-70"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </Button>
      </form>
      <div className="mt-3 flex max-w-md items-start gap-2">
        <input
          id="newsletter-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-accent"
        />
        <label htmlFor="newsletter-consent" className="text-xs leading-relaxed opacity-90">
          I agree to receive GCI newsletters and updates. You can unsubscribe at any time. We respect your privacy.
        </label>
      </div>
      {status === "success" && (
        <p className="mt-3 text-sm text-accent">{message}</p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-300" role="alert">{message}</p>
      )}
    </div>
  );
}
