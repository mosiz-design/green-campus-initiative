"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function VolunteerForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="volunteer-name">Full Name</Label>
          <Input id="volunteer-name" placeholder="John Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="volunteer-email">Email</Label>
          <Input id="volunteer-email" type="email" placeholder="you@example.com" required />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="volunteer-phone">Phone</Label>
          <Input id="volunteer-phone" type="tel" placeholder="+234 ..." required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="volunteer-institution">Institution</Label>
          <Input id="volunteer-institution" placeholder="University or College" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="volunteer-role">Area of Interest</Label>
        <Input id="volunteer-role" placeholder="e.g. Tree planting, advocacy, research" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="volunteer-message">Why do you want to volunteer?</Label>
        <Textarea id="volunteer-message" rows={4} placeholder="Tell us a bit about yourself..." required />
      </div>
      <Button type="submit" disabled={status === "submitting"} className="rounded-full">
        {status === "submitting" ? "Submitting..." : "Join as Volunteer"}
      </Button>
      {status === "success" && <p className="text-sm text-green-600 dark:text-green-400">Thank you! We will be in touch soon.</p>}
    </form>
  );
}
