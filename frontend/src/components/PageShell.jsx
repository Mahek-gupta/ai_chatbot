import { AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import LoadingSkeleton from "./LoadingSkeleton.jsx";

export function PageShell({ page, loading, error, eyebrow, children }) {
  if (loading) return <LoadingSkeleton />;
  if (error || !page) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <AlertCircle className="mx-auto mb-4 text-orange" size={28} />
        <h1 className="font-display text-3xl font-semibold">We couldn't load this page</h1>
        <p className="mt-3 text-slate-600">{error || "Please try again in a moment."}</p>
        <Link to="/" className="button-primary mx-auto mt-7 w-fit"><ArrowRight size={16} /> Back home</Link>
      </main>
    );
  }
  return (
    <main className="page-enter mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">{page.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{page.subtitle}</p>
      {children}
    </main>
  );
}

export function InfoSections({ sections = [] }) {
  if (!sections.length) return null;
  return (
    <section className="mt-14 grid gap-5 md:grid-cols-2">
      {sections.map((section) => (
        <article className="rounded-3xl bg-sage/60 p-6 sm:p-8" key={section.heading}>
          <h2 className="font-display text-xl font-semibold text-ink">{section.heading}</h2>
          <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
        </article>
      ))}
    </section>
  );
}
