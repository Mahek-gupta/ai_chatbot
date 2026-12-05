import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/payment", label: "Payment" },
  { to: "/career", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? "text-moss" : "text-slate-600 hover:text-ink"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-ink/5 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link aria-label="Meridian home" className="flex items-center gap-2.5" to="/">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-moss text-sm font-bold text-white">m</span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">meridian<span className="text-orange">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => <NavLink className={navClass} key={link.to} to={link.to}>{link.label}</NavLink>)}
          <Link className="inline-flex items-center gap-1 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-moss" to="/contact">
            Say hello <ArrowUpRight size={15} />
          </Link>
        </nav>
        <button aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="rounded-xl p-2 text-ink md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <nav className="grid gap-1 border-t border-ink/5 bg-cream px-5 py-4 md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <NavLink className={({ isActive }) => `rounded-xl px-3 py-3 text-sm font-medium ${isActive ? "bg-sage text-moss" : "text-slate-700"}`} key={link.to} onClick={() => setOpen(false)} to={link.to}>{link.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
