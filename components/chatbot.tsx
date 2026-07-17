"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/site-config";
import { faqs, programs, events, leaders } from "@/lib/data";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "bot";
  text: string;
}

const suggestions = [
  "What is GCI?",
  "How do I volunteer?",
  "What programs do you run?",
  "How can I donate?",
  "Upcoming events",
  "Who leads GCI?",
];

function findAnswer(input: string) {
  const q = input.toLowerCase();

  const greeting = /^(hi|hello|hey|good morning|good afternoon|good evening)/;
  if (greeting.test(q)) {
    return `Hello! I'm the GCI assistant. I can help you learn about Green Campus Initiative, our programs, events, volunteering, partnerships, and donations.`;
  }

  if (/donation|donate|give|contribution|support/.test(q)) {
    return `Your donation funds tree planting, workshops, research grants, and campus chapter operations. Visit ${siteConfig.url}/donate/ to donate securely via PayPal or card.`;
  }

  if (/volunteer|join|become.*member|membership/.test(q)) {
    return `You can join as a volunteer or campus ambassador through ${siteConfig.url}/volunteer/. We will connect you with the chapter nearest to you.`;
  }

  if (/program|initiative|project|workshop|summit|tree|recycling/.test(q)) {
    const list = programs.map((p) => `- ${p.title}`).join("\n");
    return `GCI runs several programs:\n${list}\n\nLearn more at ${siteConfig.url}/programs/.`;
  }

  if (/event|upcoming|summit|campaign/.test(q)) {
    const upcoming = events.filter((e) => e.isUpcoming);
    if (upcoming.length === 0) return `There are no upcoming events listed right now. Check ${siteConfig.url}/events/ for updates.`;
    const list = upcoming.map((e) => `- ${e.title}`).join("\n");
    return `Upcoming events:\n${list}\n\nSee details and register at ${siteConfig.url}/events/.`;
  }

  if (/partner|sponsor|collaboration|institution/.test(q)) {
    return `GCI partners with universities, NGOs, and corporate sponsors. If your institution would like to collaborate, visit ${siteConfig.url}/partners/ or ${siteConfig.url}/contact/.`;
  }

  if (/leader|team|president|director|executive|who.*gci/.test(q)) {
    const list = leaders.map((l) => `- ${l.name}, ${l.role}`).join("\n");
    return `GCI leadership includes:\n${list}\n\nRead more at ${siteConfig.url}/about/.`;
  }

  if (/contact|email|phone|address|reach/.test(q)) {
    return `You can reach us at ${siteConfig.email}. Our address is ${siteConfig.address}. Visit ${siteConfig.url}/contact/ to send a message.`;
  }

  for (const faq of faqs) {
    if (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      q.split(" ").some((word) => faq.question.toLowerCase().includes(word) && word.length > 3)
    ) {
      return faq.answer;
    }
  }

  return `I'm not sure about that. Try rephrasing or visit ${siteConfig.url}/about/ for more information. You can also contact us at ${siteConfig.email}.`;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: `Hi! I'm the GCI assistant. Ask me about GCI's mission, programs, events, volunteering, partnerships, or donations.`,
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: findAnswer(text) }]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex w-[90vw] max-w-sm flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl" role="dialog" aria-label="GCI assistant chat">
          <div className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground">
            <div className="flex items-center gap-2 font-heading font-semibold">
              <Bot className="h-5 w-5" /> GCI Assistant
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1 hover:bg-primary-foreground/10"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex h-80 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm",
                  m.role === "user"
                    ? "self-end bg-primary text-primary-foreground"
                    : "self-start bg-muted text-foreground"
                )}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full bg-muted px-2.5 py-1 text-xs text-foreground hover:bg-primary/10 hover:text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <Input
                type="text"
                placeholder="Type your question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full"
                aria-label="Chat message"
              />
              <Button type="submit" size="icon" className="rounded-full" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}

      <Button
        onClick={() => setOpen((o) => !o)}
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  );
}
