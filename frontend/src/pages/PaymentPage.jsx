import { useMemo, useState } from "react";
import { Banknote, CreditCard, Landmark, ShieldCheck } from "lucide-react";
import usePageInfo from "../hooks/usePageInfo.js";
import { InfoSections, PageShell } from "../components/PageShell.jsx";

const methodIcons = { upi: Banknote, card: CreditCard, bank: Landmark };

export default function PaymentPage() {
  const { page, loading, error } = usePageInfo("payment");
  const [amount, setAmount] = useState(5000);
  const [methodIndex, setMethodIndex] = useState(0);
  const [months, setMonths] = useState(6);
  const methods = page?.items || [];
  const method = methods[methodIndex];
  const fee = useMemo(() => amount * (method?.feePercent || 0) / 100, [amount, method]);
  const monthly = useMemo(() => {
    const rate = 0.015;
    return months > 0 ? (amount * rate * (1 + rate) ** months) / ((1 + rate) ** months - 1) : amount;
  }, [amount, months]);

  return (
    <PageShell page={page} loading={loading} error={error} eyebrow="PAYMENT, YOUR WAY">
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_.85fr]">
        <section className="rounded-3xl border border-ink/5 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-sage text-moss"><ShieldCheck size={19} /></span><div><h2 className="font-display text-xl font-semibold">Choose a payment method</h2><p className="mt-1 text-sm text-slate-500">Secure and encrypted checkout</p></div></div>
          <div className="mt-6 grid gap-3">
            {methods.map((item, index) => {
              const Icon = methodIcons[item.icon] || CreditCard;
              return <button aria-pressed={methodIndex === index} className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${methodIndex === index ? "border-moss bg-sage/50" : "border-ink/10 hover:border-moss/50"}`} key={item.name} onClick={() => setMethodIndex(index)}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-moss"><Icon size={19} /></span>
                <span className="flex-1"><span className="block font-semibold text-ink">{item.name}</span><span className="mt-1 block text-sm text-slate-500">{item.description}</span></span>
                <span className="text-xs font-medium text-slate-500">{item.feePercent ? `${item.feePercent}% fee` : "No fee"}</span>
                <span className={`h-4 w-4 rounded-full border ${methodIndex === index ? "border-[5px] border-moss" : "border-slate-300"}`} />
              </button>;
            })}
          </div>
        </section>
        <section className="rounded-3xl bg-ink p-6 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-white/55">PAYMENT ESTIMATOR</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">Know before you pay.</h2>
          <label className="mt-7 block text-sm text-white/70" htmlFor="payment-amount">Order amount</label>
          <div className="mt-2 flex items-center rounded-xl border border-white/15 bg-white/5 px-4 focus-within:border-white/50"><span className="text-white/60">₹</span><input className="w-full bg-transparent px-3 py-3 text-lg font-semibold outline-none" id="payment-amount" max="500000" min="100" onChange={(event) => setAmount(Math.max(100, Number(event.target.value) || 100))} type="number" value={amount} /></div>
          <label className="mt-5 block text-sm text-white/70" htmlFor="emi-months">EMI duration · {months} months</label>
          <input className="mt-3 w-full accent-[#92b59d]" id="emi-months" max="12" min="3" onChange={(event) => setMonths(Number(event.target.value))} step="3" type="range" value={months} />
          <div className="mt-7 space-y-3 border-t border-white/15 pt-5 text-sm">
            <div className="flex justify-between text-white/70"><span>Selected method</span><span className="text-white">{method?.name || "—"}</span></div>
            <div className="flex justify-between text-white/70"><span>Estimated fee</span><span className="text-white">₹{fee.toFixed(2)}</span></div>
            <div className="flex justify-between text-white/70"><span>Estimated EMI*</span><span className="font-semibold text-white">₹{monthly.toFixed(0)} / month</span></div>
            <div className="flex justify-between border-t border-white/15 pt-4 text-base font-semibold"><span>Total today</span><span>₹{(amount + fee).toFixed(2)}</span></div>
          </div>
          <p className="mt-4 text-xs leading-5 text-white/50">*Illustrative estimate at 1.5% monthly interest. Final fees and EMI terms are shown by your payment provider.</p>
        </section>
      </div>
      <InfoSections sections={page?.sections} />
    </PageShell>
  );
}
