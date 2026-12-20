import { TypingDots } from "@/components/site/Loaders";
import { useRef, useState } from "react";
import { useCloseOnBack } from "@/hooks/use-close-on-back";
import { MessageCircle, X, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const CHAT_CONSENT_KEY = "chat-consent";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    {
      role: "bot",
      text: "Hello, I'm the Review's assistant. Ask me about articles, frameworks, or resources.",
    },
  ]);
  const [input, setInput] = useState("");
  // Nothing typed here is sent anywhere until the visitor has read the notice
  // and pressed "Agree and start" (California CIPA s.631, GDPR, DPDP). The
  // choice lasts for this browser tab only.
  const [agreed, setAgreed] = useState(() => {
    try {
      return sessionStorage.getItem(CHAT_CONSENT_KEY) === "yes";
    } catch {
      return false;
    }
  });
  const agree = () => {
    try {
      sessionStorage.setItem(CHAT_CONSENT_KEY, "yes");
    } catch {
      /* storage unavailable: consent applies until the chat is closed */
    }
    setAgreed(true);
  };
  const [loading, setLoading] = useState(false);

  // Back gesture / Escape closes the chat instead of leaving the page.
  useCloseOnBack(open, () => setOpen(false));

  // Swipe-to-dismiss (phones): drag the header down to close. The panel follows
  // the finger; letting go snaps it back or closes it. A CSS transition does the
  // snapping, so a new drag can interrupt it at any point.
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ startY: number; lastY: number; lastT: number; v: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || (e.target as HTMLElement).closest("button")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY - dragY, lastY: e.clientY, lastT: e.timeStamp, v: 0 };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = (e.clientY - d.lastY) / dt;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
    setDragY(Math.max(0, e.clientY - d.startY));
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (d && (dragY > 120 || d.v > 0.6)) {
      setOpen(false);
    }
    setDragY(0);
  };

  const send = async () => {
    const t = input.trim();
    if (!t || loading || !agreed) return;

    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("ask-review", {
        body: { question: t },
      });

      if (error) throw error;

      setMessages((m) => [
        ...m,
        { role: "bot", text: data?.answer ?? "Sorry, I couldn't generate a response." },
      ]);
    } catch (err) {
      console.error("ask-review error:", err);
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text: "Something went wrong reaching the assistant. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 sm:bottom-6 sm:right-6">
      {open ? (
        <div
          role="dialog"
          aria-label="Ask the Review"
          style={{
            transform: dragY ? `translateY(${dragY}px)` : undefined,
            transition: dragging ? "none" : "transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
          className="flex h-[70vh] max-h-130 w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        >
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="on-ink relative flex touch-none items-center justify-between border-b border-border bg-ink px-4 py-3 sm:touch-auto"
          >
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30 sm:hidden"
            />
            <div>
              <div className="font-serif text-sm font-semibold text-foreground">Ask the Review</div>
              <div className="text-xs text-muted-foreground">
                Questions about the Review and its resources
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="hit-slop grid h-8 w-8 place-items-center rounded-full text-foreground/70 hover:bg-secondary hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-background p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "bot"
                    ? "card-ash mr-auto rounded-bl-sm"
                    : "ml-auto rounded-br-sm bg-primary text-primary-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="card-ash mr-auto w-fit rounded-2xl rounded-bl-sm px-4 py-3 text-muted-foreground">
                <TypingDots />
              </div>
            )}
          </div>
          {!agreed ? (
            <div className="on-ink border-t border-border bg-ink p-4 text-sm leading-relaxed">
              <p className="text-foreground/85">
                Your questions are sent to an AI service, which generates the answers, and may be
                kept for a short time to run and improve this chat. Please do not type personal
                details. See the{" "}
                <Link to="/privacy-policy" hash="chat" className="text-primary underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={agree}
                className="mt-3 w-full rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-crimson-glow"
              >
                Agree and start
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="on-ink flex items-center gap-2 border-t border-border bg-ink p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                aria-label="Your question"
                enterKeyHint="send"
                disabled={loading}
                className="flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={loading}
                className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-crimson-glow disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          className="group flex items-center gap-2 rounded-md border border-primary/40 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xl transition-colors hover:bg-crimson-glow"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Ask the Review</span>
        </button>
      )}
    </div>
  );
}
