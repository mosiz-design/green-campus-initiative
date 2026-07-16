"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const amounts = ["5000", "10000", "25000", "50000", "100000"];

export function DonateForm() {
  const [selected, setSelected] = useState<string | null>("10000");
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const finalAmount = selected === "custom" ? custom : selected;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("success");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label>Choose amount (₦)</Label>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {amounts.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => { setSelected(amount); setCustom(""); }}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm font-semibold transition-colors",
                selected === amount
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/50"
              )}
            >
              ₦{Number(amount).toLocaleString()}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="custom-amount">Custom amount</Label>
        <Input
          id="custom-amount"
          type="number"
          placeholder="Enter custom amount"
          value={custom}
          onChange={(e) => { setCustom(e.target.value); setSelected("custom"); }}
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="donor-name">Full Name</Label>
          <Input id="donor-name" placeholder="John Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="donor-email">Email</Label>
          <Input id="donor-email" type="email" placeholder="you@example.com" required />
        </div>
      </div>
      <Button type="submit" className="w-full rounded-full" size="lg">
        Donate {finalAmount ? `₦${Number(finalAmount).toLocaleString()}` : ""}
      </Button>
      {status === "success" && (
        <p className="text-center text-sm text-green-600 dark:text-green-400">
          Thank you for your generous contribution! This is a demo form.
        </p>
      )}
    </form>
  );
}
