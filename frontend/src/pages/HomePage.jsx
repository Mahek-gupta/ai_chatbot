import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const cards = [
  { number: "01", title: "Ask naturally", text: "Looking for something? Just type your question in the chat.", icon: MessageCircle },
  { number: "02", title: "Get pointed there", text: "Mira understands what you mean and takes you to the right page.", icon: Compass },
  { number: "03", title: "Find the details", text: "Explore up-to-date information, or reach a real person when you need one.", icon: Check },
];

export default function HomePage() {
  return (
    <main className="page-enter">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-moss/10 bg-white px-3.5 py-2 text-xs font-medium text-moss shadow-sm">
            <Sparkles size={14} /> A more helpful way to explore
          </div>
          <h1 className="mt-7 max-w-2xl font-display text-5xl font-semibold leading-[1.07] tracking-[-.045em] text-ink sm:text-6xl lg:text-[4.5rem]">
            Good things are <span className="text-moss">closer</span> than you think.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Meet Meridian — thoughtful food, opportunities, and friendly support, all in one place. Not sure where to start? Just ask Mira.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link className="button-primary" to="/menu">Explore Meridian <ArrowRight size={17} /></Link>
            <button className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-ink transition hover:text-moss" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>
              See how it works <ArrowDown size={16} />
            </button>
          </div>
          <div className="mt-12 flex items-center gap-4 border-t border-ink/10 pt-6">
            <div className="flex -space-x-2">
              {["M", "A", "S"].map((initial, index) => <span className={`grid h-9 w-9 place-items-center rounded-full border-2 border-cream text-xs font-semibold text-white ${["bg-moss", "bg-orange", "bg-ink"][index]}`} key={initial}>{initial}</span>)}
            </div>
            <p className="text-sm text-slate-500"><span className="font-semibold text-ink">A real team, always.</span> Here when you need us.</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -left-5 top-16 h-28 w-28 rounded-full bg-[#f3c7a6]/50 blur-2xl" />
          <div className="absolute -right-4 bottom-12 h-36 w-36 rounded-full bg-[#b9d1c0]/70 blur-2xl" />
          <div className="relative rounded-[34px] border border-white/80 bg-[#e7eee8] p-5 shadow-soft sm:p-8">
            <div className="flex items-center justify-between">
              <div><p className="text-xs font-semibold uppercase tracking-[.15em] text-moss">A good day, starts here</p><p className="mt-2 font-display text-2xl font-semibold text-ink">Make yourself at home.</p></div>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-orange"><Sparkles size={20} /></span>
            </div>
            <div className="mt-7 overflow-hidden rounded-[26px] bg-white p-3 shadow-sm">
              <div className="flex aspect-[1.1/1] items-end overflow-hidden rounded-[20px] bg-[radial-gradient(ellipse_at_55%_45%,#f2d48f_0%,#d89d64_38%,#607f62_39%,#294838_72%,#172720_100%)] p-5 sm:aspect-[1.25/1]">
                <div className="w-full rounded-2xl border border-white/30 bg-white/80 p-4 backdrop-blur-md">
                  <p className="text-xs font-medium text-moss">FRESH FROM THE KITCHEN</p>
                  <p className="mt-1 font-display text-xl font-semibold text-ink">A little comfort, served warm.</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-4">
                <div><p className="font-semibold text-ink">The everyday bowl</p><p className="mt-1 text-xs text-slate-500">Good food, no fuss</p></div>
                <span className="rounded-full bg-sage px-3 py-1.5 text-sm font-semibold text-moss">₹289</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-ink/5 bg-white px-4 py-3 shadow-soft sm:-left-8">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff3e9] text-orange"><MessageCircle size={17} /></span>
              <div><p className="text-xs font-semibold text-ink">Need a hand?</p><p className="text-[11px] text-slate-500">Mira is just a message away</p></div>
              <ArrowUpRight className="ml-1 text-moss" size={16} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" id="how-it-works">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="eyebrow">YOUR HELPFUL SHORTCUT</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">A question is all it takes.</h2>
            <p className="mt-4 leading-7 text-slate-600">Our AI assistant helps you get where you want to go. Tap a shortcut or ask something in your own words.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {cards.map(({ number, title, text, icon: Icon }) => (
              <article className="rounded-3xl border border-ink/5 bg-cream p-7 transition hover:-translate-y-1 hover:shadow-soft" key={number}>
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage text-moss"><Icon size={20} /></span>
                  <span className="font-mono text-xs text-slate-400">{number}</span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {[["Menu", "/menu"], ["Payment", "/payment"], ["Career", "/career"], ["Contact", "/contact"]].map(([label, path]) => (
              <Link className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-moss hover:text-moss" key={path} to={path}>{label} <ArrowUpRight size={14} /></Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
