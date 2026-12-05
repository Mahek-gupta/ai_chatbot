import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return <main className="mx-auto max-w-2xl px-5 py-28 text-center"><p className="eyebrow">404 · NOT FOUND</p><h1 className="mt-4 font-display text-4xl font-semibold">This page took a detour.</h1><p className="mt-4 text-slate-600">Let's get you back to somewhere helpful.</p><Link className="button-primary mx-auto mt-8 w-fit" to="/"><ArrowLeft size={16} /> Back home</Link></main>;
}
