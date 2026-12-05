import { ArrowUpRight } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import ChatWidget from "./ChatWidget.jsx";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <Outlet />
      <footer className="border-t border-ink/5 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link className="font-display text-lg font-semibold" to="/">meridian<span className="text-orange">.</span></Link>
          <p className="text-sm text-slate-500">A little more thoughtful, every day.</p>
          <Link className="inline-flex items-center gap-1 text-sm font-medium text-moss hover:text-ink" to="/contact">Talk to our team <ArrowUpRight size={15} /></Link>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
