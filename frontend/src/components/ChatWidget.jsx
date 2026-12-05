import { useEffect, useRef, useState } from "react";
import { ChevronDown, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../lib/api.js";

const actions = [
  { label: "Explore the menu", route: "/menu" },
  { label: "Payment options", route: "/payment" },
  { label: "Open careers", route: "/career" },
  { label: "Get in touch", route: "/contact" },
];
const routeLabels = { "/menu": "Menu", "/payment": "Payment", "/career": "Career", "/contact": "Contact" };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi there! I'm Mira, your Meridian guide. What can I help you find today?" },
  ]);
  const navigate = useNavigate();
  const location = useLocation();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function chooseAction(route) {
    const label = routeLabels[route];
    setMessages((current) => [
      ...current,
      { role: "user", text: `Take me to ${label}.` },
      { role: "assistant", text: `Absolutely — here's everything you need on ${label.toLowerCase()}.` },
    ]);
    navigate(route);
    setOpen(true);
  }

  async function sendMessage(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || sending) return;
    setInput("");
    setMessages((current) => [...current, { role: "user", text: message }]);
    setSending(true);
    try {
      const { data } = await api.post("/chat", { message });
      setMessages((current) => [...current, { role: "assistant", text: data.reply }]);
      if (data.route && data.route !== location.pathname) navigate(data.route);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", text: getErrorMessage(error), error: true }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-7 sm:right-7">
      {open && (
        <section aria-label="Mira AI assistant" className="mb-4 flex h-[min(620px,calc(100vh-120px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-[0_24px_80px_rgba(27,45,34,.2)]">
          <div className="flex items-center justify-between bg-moss px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15"><Sparkles size={19} /></span>
              <div><p className="font-semibold">Mira</p><p className="text-xs text-white/70">Your Meridian guide</p></div>
            </div>
            <button aria-label="Minimize chat" className="rounded-full p-2 transition hover:bg-white/15" onClick={() => setOpen(false)}><ChevronDown size={20} /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#fbfcfa] p-4">
            {messages.map((message, index) => (
              <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`} key={`${index}-${message.text.slice(0, 12)}`}>
                <p className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "rounded-br-md bg-moss text-white" : message.error ? "rounded-bl-md bg-red-50 text-red-700" : "rounded-bl-md border border-sage bg-white text-slate-700"}`}>
                  {message.text}
                </p>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="pt-1">
                <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[.13em] text-slate-400">Quick links</p>
                <div className="grid grid-cols-2 gap-2">
                  {actions.map((action) => (
                    <button className="rounded-xl border border-sage bg-white px-3 py-2.5 text-left text-xs font-medium text-ink transition hover:border-moss hover:bg-sage/50" key={action.route} onClick={() => chooseAction(action.route)}>
                      {action.label} <span className="ml-1 text-moss">↗</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {sending && <p className="ml-1 text-xs text-slate-400">Mira is thinking…</p>}
            <div ref={bottomRef} />
          </div>
          <form className="flex items-center gap-2 border-t border-ink/5 bg-white p-3" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-message">Ask Mira a question</label>
            <input autoComplete="off" className="min-w-0 flex-1 rounded-xl bg-cream px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-moss/20" id="chat-message" maxLength={2000} onChange={(event) => setInput(event.target.value)} placeholder="Ask me anything…" value={input} />
            <button aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-moss text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50" disabled={!input.trim() || sending} type="submit"><Send size={17} /></button>
          </form>
        </section>
      )}
      <button aria-expanded={open} aria-label={open ? "Close assistant" : "Open AI assistant"} className="group flex items-center gap-3 rounded-full bg-ink py-3 pl-4 pr-3 text-white shadow-[0_10px_30px_rgba(23,39,32,.25)] transition hover:-translate-y-0.5 hover:bg-moss" onClick={() => setOpen(!open)}>
        <span className="text-sm font-medium">{open ? "Close Mira" : "Ask Mira"}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">{open ? <X size={19} /> : <MessageCircle size={20} />}</span>
      </button>
    </div>
  );
}
