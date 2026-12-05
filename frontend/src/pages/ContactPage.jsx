import { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import usePageInfo from "../hooks/usePageInfo.js";
import { InfoSections, PageShell } from "../components/PageShell.jsx";
import api, { getErrorMessage } from "../lib/api.js";

const icons = { Email: Mail, Phone, Office: MapPin, Hours: Clock3 };

export default function ContactPage() {
  const { page, loading, error } = usePageInfo("contact");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  async function submit(event) {
    event.preventDefault();
    setStatus({ loading: true, error: "", success: "" });
    try {
      const { data } = await api.post("/inquiries", form);
      setStatus({ loading: false, error: "", success: data.message });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (requestError) {
      setStatus({ loading: false, error: getErrorMessage(requestError), success: "" });
    }
  }

  return (
    <PageShell page={page} loading={loading} error={error} eyebrow="SAY HELLO">
      <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <section className="rounded-3xl bg-sage/60 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-moss">HERE TO HELP</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">Let's talk.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">Pick whichever way works for you. We’ll be happy to help.</p>
          <div className="mt-7 space-y-3">
            {(page?.items || []).map((item) => {
              const Icon = icons[item.label] || Mail;
              const content = item.href ? <a className="text-sm font-medium text-ink hover:text-moss" href={item.href}>{item.value}</a> : <p className="text-sm font-medium leading-6 text-ink">{item.value}</p>;
              return <div className="flex gap-3 rounded-2xl bg-white p-4" key={item.label}><span className="mt-0.5 text-moss"><Icon size={18} /></span><div><p className="mb-1 text-xs text-slate-500">{item.label}</p>{content}</div></div>;
            })}
          </div>
        </section>
        <section className="rounded-3xl border border-ink/5 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-moss">SEND A NOTE</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">How can we help?</h2>
          {status.success ? <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-sm leading-6 text-emerald-800" role="status">{status.success}</div> : (
            <form className="mt-6 space-y-4" onSubmit={submit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-label">Your name<input className="form-input" maxLength={100} onChange={(event) => setForm({ ...form, name: event.target.value })} required value={form.name} /></label>
                <label className="form-label">Email address<input className="form-input" maxLength={254} onChange={(event) => setForm({ ...form, email: event.target.value })} required type="email" value={form.email} /></label>
              </div>
              <label className="form-label">Subject<input className="form-input" maxLength={160} onChange={(event) => setForm({ ...form, subject: event.target.value })} required value={form.subject} /></label>
              <label className="form-label">Your message<textarea className="form-input min-h-32 resize-y" maxLength={3000} onChange={(event) => setForm({ ...form, message: event.target.value })} required value={form.message} /></label>
              {status.error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{status.error}</p>}
              <button className="button-primary disabled:opacity-60" disabled={status.loading} type="submit">{status.loading ? "Sending…" : "Send inquiry"} <ArrowUpRight size={16} /></button>
            </form>
          )}
        </section>
      </div>
      <InfoSections sections={page?.sections} />
    </PageShell>
  );
}
