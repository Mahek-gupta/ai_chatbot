import { useMemo, useState } from "react";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import usePageInfo from "../hooks/usePageInfo.js";
import { InfoSections, PageShell } from "../components/PageShell.jsx";

export default function MenuPage() {
  const { page, loading, error } = usePageInfo("menu");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set((page?.items || []).map((item) => item.category))], [page]);
  const items = (page?.items || []).filter((item) => category === "All" || item.category === category);

  return (
    <PageShell page={page} loading={loading} error={error} eyebrow="THE MENU">
      <div className="mt-9 flex flex-wrap gap-2">
        {categories.map((name) => <button aria-pressed={category === name} className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === name ? "bg-moss text-white" : "border border-ink/10 bg-white text-slate-600 hover:border-moss hover:text-moss"}`} key={name} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article className="group flex min-h-64 flex-col rounded-3xl border border-ink/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft" key={item.name}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage text-moss"><UtensilsCrossed size={19} /></span>
              <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${item.available ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{item.available ? "Available today" : "Sold out"}</span>
            </div>
            <div className="mt-6 flex items-start justify-between gap-3">
              <div><p className="text-xs font-medium uppercase tracking-[.12em] text-moss">{item.category}</p><h2 className="mt-1 font-display text-xl font-semibold text-ink">{item.name}</h2></div>
              <span className="pt-1 font-semibold text-ink">₹{item.price}</span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
            <Link className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-moss" to="/contact">Ask us about this <ArrowUpRight size={15} /></Link>
          </article>
        ))}
      </div>
      <InfoSections sections={page?.sections} />
    </PageShell>
  );
}
