import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, MapPin, X } from "lucide-react";
import usePageInfo from "../hooks/usePageInfo.js";
import { InfoSections, PageShell } from "../components/PageShell.jsx";
import api, { getErrorMessage } from "../lib/api.js";

function ApplicationModal({ role, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  async function submit(event) {
    event.preventDefault();
    setStatus({ loading: true, error: "", success: "" });
    try {
      const { data } = await api.post("/applications", { ...form, role });
      setStatus({ loading: false, error: "", success: data.message });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ loading: false, error: getErrorMessage(error), success: "" });
    }
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/50 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section aria-labelledby="apply-title" aria-modal="true" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-soft sm:p-8" role="dialog">
        <div className="flex items-start justify-between gap-4">
          <div><p className="eyebrow">YOUR NEXT CHAPTER</p><h2 className="mt-2 font-display text-2xl font-semibold" id="apply-title">Apply for {role}</h2></div>
          <button aria-label="Close application form" className="rounded-full p-2 text-slate-500 hover:bg-sage" onClick={onClose}><X size={20} /></button>
        </div>
        {status.success ? <div className="mt-7 rounded-2xl bg-emerald-50 p-5 text-emerald-800"><p className="font-semibold">Application received</p><p className="mt-2 text-sm leading-6">{status.success}</p><button className="mt-4 font-semibold underline" onClick={onClose}>Done</button></div> : (
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label className="form-label">Your name<input className="form-input" maxLength={100} onChange={(event) => setForm({ ...form, name: event.target.value })} required value={form.name} /></label>
            <label className="form-label">Email address<input className="form-input" maxLength={254} onChange={(event) => setForm({ ...form, email: event.target.value })} required type="email" value={form.email} /></label>
            <label className="form-label">A note for our team <span className="font-normal text-slate-400">(optional)</span><textarea className="form-input min-h-28 resize-y" maxLength={2000} onChange={(event) => setForm({ ...form, message: event.target.value })} value={form.message} /></label>
            {status.error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{status.error}</p>}
            <button className="button-primary w-full justify-center disabled:opacity-60" disabled={status.loading} type="submit">{status.loading ? "Sending…" : "Send application"} <ArrowUpRight size={16} /></button>
          </form>
        )}
      </section>
    </div>
  );
}

export default function CareerPage() {
  const { page, loading, error } = usePageInfo("career");
  const [selectedRole, setSelectedRole] = useState("");

  return (
    <PageShell page={page} loading={loading} error={error} eyebrow="COME GROW WITH US">
      <div className="mt-10 grid gap-4">
        {(page?.items || []).map((role) => (
          <article className="rounded-3xl border border-ink/5 bg-white p-6 shadow-sm transition hover:shadow-soft sm:p-7" key={role.title}>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage text-moss"><BriefcaseBusiness size={20} /></span>
                <div><p className="text-xs font-semibold uppercase tracking-[.12em] text-moss">{role.department}</p><h2 className="mt-1 font-display text-xl font-semibold text-ink">{role.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{role.description}</p></div>
              </div>
              <button className="button-primary shrink-0" onClick={() => setSelectedRole(role.title)}>Apply now <ArrowUpRight size={16} /></button>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-ink/5 pt-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5"><MapPin size={15} />{role.location}</span><span>{role.experience}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">{role.skills?.map((skill) => <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-slate-600" key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
      <InfoSections sections={page?.sections} />
      {selectedRole && <ApplicationModal role={selectedRole} onClose={() => setSelectedRole("")} />}
    </PageShell>
  );
}
