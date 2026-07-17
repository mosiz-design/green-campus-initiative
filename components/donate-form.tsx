"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface PayPalOrderActions {
  order: {
    create: (data: {
      purchase_units: { amount: { currency_code: string; value: string }; description?: string }[];
    }) => Promise<string>;
    capture: () => Promise<unknown>;
  };
}

interface PayPalButtons {
  render: (container: HTMLElement) => void;
}

interface PayPalSDK {
  Buttons: (config: {
    createOrder: (data: unknown, actions: PayPalOrderActions) => Promise<string>;
    onApprove: (data: unknown, actions: PayPalOrderActions) => Promise<void>;
    onError?: (err: Error) => void;
  }) => PayPalButtons;
}

declare global {
  interface Window {
    paypal?: PayPalSDK;
  }
}

const amounts = ["10", "25", "50", "100", "250"];

function formatAmount(value: string) {
  const n = Number(value);
  return Number.isNaN(n) ? "0.00" : n.toFixed(2);
}

function PayPalButton({ amount }: { amount: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const clientId = siteConfig.paypal.clientId;

  const render = useCallback(() => {
    if (!containerRef.current || !window.paypal) return;
    containerRef.current.innerHTML = "";
    window.paypal
      .Buttons({
        createOrder: (_data: unknown, actions: PayPalOrderActions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: { currency_code: "USD", value: formatAmount(amount) },
                description: `Donation to ${siteConfig.name}`,
              },
            ],
          });
        },
        onApprove: async (_data: unknown, actions: PayPalOrderActions) => {
          await actions.order.capture();
          alert("Thank you for your donation!");
        },
        onError: (err: Error) => {
          console.error("PayPal error:", err);
        },
      })
      .render(containerRef.current);
  }, [amount]);

  useEffect(() => {
    if (!clientId || !containerRef.current) return;
    if (document.getElementById("paypal-script")) {
      if (window.paypal) {
        render();
      } else {
        const onLoad = () => {
          if (window.paypal) render();
        };
        window.addEventListener("paypal-loaded", onLoad, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.id = "paypal-script";
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=USD&intent=capture`;
    script.async = true;
    script.onload = () => {
      setLoaded(true);
      window.dispatchEvent(new Event("paypal-loaded"));
    };
    document.body.appendChild(script);
  }, [clientId, render]);

  useEffect(() => {
    if (loaded && window.paypal && containerRef.current) {
      render();
    }
  }, [loaded, render]);

  if (!clientId) {
    return (
      <p className="text-sm text-muted-foreground">
        PayPal donations are temporarily unavailable. Please use the card option below.
      </p>
    );
  }

  return <div ref={containerRef} className="min-h-[40px]" aria-live="polite" />;
}

export function DonateForm() {
  const [selected, setSelected] = useState<string | null>("50");
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [active, setActive] = useState<"paypal" | "stripe">("paypal");

  const finalAmount = selected === "custom" ? custom : selected || "";

  const getStripeHref = () => {
    if (!siteConfig.stripe.paymentLink || !finalAmount || Number(finalAmount) <= 0) return "#";
    const cents = Math.round(Number(finalAmount) * 100);
    try {
      const url = new URL(siteConfig.stripe.paymentLink);
      if (!Number.isNaN(cents) && cents > 0) {
        url.searchParams.set("prefilled_amount", cents.toString());
      }
      return url.toString();
    } catch {
      return "#";
    }
  };
  const stripeHref = getStripeHref();

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-6"
      aria-label="Donation form"
    >
      <div className="space-y-2">
        <Label>Choose amount (USD)</Label>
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
              aria-pressed={selected === amount}
            >
              ${Number(amount).toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="custom-amount">Custom amount</Label>
        <Input
          id="custom-amount"
          type="number"
          min="1"
          step="0.01"
          placeholder="Enter custom amount in USD"
          value={custom}
          onChange={(e) => { setCustom(e.target.value); setSelected("custom"); }}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="donor-name">Full Name</Label>
          <Input id="donor-name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="donor-email">Email</Label>
          <Input
            id="donor-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Payment method</Label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActive("paypal")}
            className={cn(
              "rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
              active === "paypal"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-foreground hover:border-primary/50"
            )}
            aria-pressed={active === "paypal"}
          >
            PayPal
          </button>
          <button
            type="button"
            onClick={() => setActive("stripe")}
            className={cn(
              "rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
              active === "stripe"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-foreground hover:border-primary/50"
            )}
            aria-pressed={active === "stripe"}
          >
            Card (Stripe)
          </button>
        </div>
      </div>

      {active === "paypal" ? (
        <PayPalButton amount={finalAmount} />
      ) : (
        <Button
          asChild
          className="w-full rounded-full"
          size="lg"
          disabled={!siteConfig.stripe.paymentLink || !finalAmount || Number(finalAmount) <= 0}
        >
          <a
            href={stripeHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Donate {finalAmount ? `$${formatAmount(finalAmount)}` : ""} with Card
          </a>
        </Button>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Secure payment processing. You can update your donation details before confirming.
      </p>
    </form>
  );
}
