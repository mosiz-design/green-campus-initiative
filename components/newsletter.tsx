"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter({ variant = "section" }: { variant?: "section" | "inline" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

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
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className="h-12 rounded-full border-white/20 bg-white/10 px-5 text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-accent"
          aria-label="Email address"
        />
        <Button type="submit" className="h-12 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-6">
          Subscribe
        </Button>
      </form>
      {status === "success" && (
        <p className="mt-3 text-sm text-accent">Thanks for subscribing! We will keep you updated.</p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-300">Please enter a valid email address.</p>
      )}
    </div>
  );
}
