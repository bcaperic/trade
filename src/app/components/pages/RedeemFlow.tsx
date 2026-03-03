import { useParams, useNavigate } from "react-router";
import { CARDS, INITIAL_HOLDINGS, formatCurrency } from "../mockData";
import { Package, CheckCircle, Truck, MapPin, CreditCard, ArrowLeft, Shield, Clock } from "lucide-react";
import { useState } from "react";

type Step = "confirm" | "shipping" | "payment" | "status";

export function RedeemFlow() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find redeemable cards
  const redeemableHoldings = INITIAL_HOLDINGS.filter((h) => h.sharesOwned >= 100);
  const card = id ? CARDS.find((c) => c.id === id) : null;
  const holding = card ? INITIAL_HOLDINGS.find((h) => h.cardId === card.id) : null;

  const [step, setStep] = useState<Step>("confirm");
  const [address, setAddress] = useState({ name: "", street: "", city: "", state: "", zip: "", country: "United States" });
  const shippingCost = 45.00;
  const insuranceCost = 125.00;

  // If no card ID, show list of redeemable cards
  if (!card || !holding || holding.sharesOwned < 100) {
    return (
      <div className="max-w-lg mx-auto px-3 sm:px-4 py-6 sm:py-8 pb-20 md:pb-8 font-[Inter,sans-serif]">
        <h1 className="text-[1rem] sm:text-[0.875rem] text-[#1c1c1e] mb-1">Redeem Physical Cards</h1>
        <p className="text-[0.75rem] sm:text-[0.625rem] text-[#aeaeb2] mb-4">Cards where you own 100/100 shares can be redeemed from the vault.</p>
        {redeemableHoldings.length === 0 ? (
          <div className="bg-white border border-dashed border-[#d4d4d8] rounded p-8 text-center">
            <Package size={24} className="text-[#d4d4d8] mx-auto mb-2" />
            <p className="text-[0.6875rem] text-[#636366] mb-0.5">No redeemable cards</p>
            <p className="text-[0.5625rem] text-[#aeaeb2] mb-3">Collect 100/100 shares of a card to unlock physical redemption.</p>
            <button onClick={() => navigate("/markets")} className="bg-[#0f172a] text-white px-3 py-1 rounded text-[0.5625rem] cursor-pointer">Browse Markets</button>
          </div>
        ) : (
          <div className="space-y-2">
            {redeemableHoldings.map((h) => {
              const c = CARDS.find((x) => x.id === h.cardId)!;
              return (
                <div key={h.cardId} className="bg-white border border-[#e8e8ec] rounded p-3 flex items-center gap-3 hover:border-[#34c759]/40 transition-colors">
                  <div className="w-10 h-10 rounded bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={c.image} alt="" className="w-full h-full object-cover" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{c.ticker}</span>
                      <span className="text-[0.375rem] text-[#34c759] bg-[#34c759]/8 px-1 py-px rounded">100/100</span>
                    </div>
                    <span className="text-[0.5rem] text-[#aeaeb2]">{c.name} · {c.grade}</span>
                  </div>
                  <button onClick={() => navigate(`/redeem/${c.id}`)} className="bg-[#34c759] hover:bg-[#2db84e] text-white text-[0.5rem] px-3 py-1 rounded cursor-pointer transition-colors flex items-center gap-1">
                    <Package size={9} /> Redeem
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const steps: Step[] = ["confirm", "shipping", "payment", "status"];
  const stepLabels = { confirm: "Verify Ownership", shipping: "Shipping Address", payment: "Shipping Payment", status: "Confirmation" };

  return (
    <div className="max-w-lg mx-auto px-3 sm:px-4 py-4 sm:py-5 pb-20 md:pb-5 font-[Inter,sans-serif]">
      <button onClick={() => navigate("/portfolio")} className="flex items-center gap-1 text-[0.625rem] text-[#aeaeb2] hover:text-[#636366] mb-3 cursor-pointer transition-colors">
        <ArrowLeft size={11} /> Portfolio
      </button>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex items-center gap-1">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.4375rem] transition-colors ${
                steps.indexOf(step) > i ? "bg-[#34c759] text-white" :
                steps.indexOf(step) === i ? "bg-[#0f172a] text-white" :
                "bg-[#f2f2f7] text-[#c8c8cc]"
              }`}>{steps.indexOf(step) > i ? "✓" : i + 1}</div>
              <span className={`text-[0.4375rem] hidden sm:inline ${steps.indexOf(step) >= i ? "text-[#1c1c1e]" : "text-[#c8c8cc]"}`}>{stepLabels[s]}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 ${steps.indexOf(step) > i ? "bg-[#34c759]" : "bg-[#eeeef0]"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Confirm Ownership */}
      {step === "confirm" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#f5f5f7]">
              <div className="w-10 h-10 rounded bg-[#f2f2f7] overflow-hidden"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
              <div className="flex-1">
                <div className="flex items-center gap-1"><span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span><span className="text-[0.375rem] text-[#34c759] bg-[#34c759]/8 px-1 py-px rounded">100/100</span></div>
                <span className="text-[0.5rem] text-[#aeaeb2]">{card.name}</span>
              </div>
            </div>
            <div className="bg-[#fafbfc] rounded p-2.5 space-y-1">
              {[
                { l: "Grade", v: card.grade },
                { l: "Grader", v: card.grader },
                { l: "Cert #", v: card.certNumber },
                { l: "Vault", v: card.vaultLocation },
                { l: "Shares Owned", v: "100/100" },
                { l: "Card Value", v: formatCurrency(card.price * 100) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.5625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-1.5 text-[0.4375rem] text-[#c8c8cc]">
            <Shield size={8} className="text-[#34c759] mt-px flex-shrink-0" />
            Redeeming burns all 100 shares and removes the card from exchange trading. The physical card will be shipped to your address.
          </div>
          <button onClick={() => setStep("shipping")} className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-white py-2 rounded text-[0.625rem] cursor-pointer transition-colors shadow-sm">
            Continue — Enter Shipping Address
          </button>
        </div>
      )}

      {/* Step 2: Shipping Address */}
      {step === "shipping" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-2 flex items-center gap-1"><MapPin size={11} /> Shipping Address</h3>
            <div className="space-y-2">
              {[
                { key: "name", label: "Full Name", placeholder: "John Doe" },
                { key: "street", label: "Street Address", placeholder: "123 Main St, Apt 4B" },
                { key: "city", label: "City", placeholder: "New York" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">{f.label}</label>
                  <input type="text" value={(address as any)[f.key]} onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })} placeholder={f.placeholder} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.625rem] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                </div>
              ))}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">State</label>
                  <input type="text" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} placeholder="NY" className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.625rem] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                </div>
                <div>
                  <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">ZIP</label>
                  <input type="text" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} placeholder="10001" className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.625rem] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                </div>
                <div>
                  <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">Country</label>
                  <input type="text" value={address.country} readOnly className="w-full bg-[#eeeef0] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.625rem] text-[#8e8e93] outline-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep("confirm")} className="flex-1 border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] py-2 rounded text-[0.625rem] cursor-pointer transition-colors">Back</button>
            <button onClick={() => setStep("payment")} className="flex-1 bg-[#0f172a] hover:bg-[#1e293b] text-white py-2 rounded text-[0.625rem] cursor-pointer transition-colors shadow-sm">Continue to Payment</button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === "payment" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-2">Shipping Cost</h3>
            <div className="bg-[#fafbfc] rounded p-2.5 space-y-1">
              {[
                { l: "Insured FedEx Priority", v: formatCurrency(shippingCost) },
                { l: "Transit Insurance (full card value)", v: formatCurrency(insuranceCost) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.5625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#eeeef0] pt-1 flex justify-between">
                <span className="text-[0.625rem] text-[#1c1c1e]">Total Shipping</span>
                <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(shippingCost + insuranceCost)}</span>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-2">Payment Method</h3>
            <div className="flex items-center gap-2 border-2 border-[#0f172a] rounded px-3 py-2 bg-[#fafbfc]">
              <CreditCard size={14} className="text-[#1c1c1e]" />
              <div className="flex-1">
                <p className="text-[0.625rem] text-[#1c1c1e]">Card on file</p>
                <p className="text-[0.4375rem] text-[#aeaeb2]">Visa ending in •••• 4242</p>
              </div>
              <div className="w-3 h-3 rounded-full border-2 border-[#0f172a] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#0f172a] rounded-full" /></div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep("shipping")} className="flex-1 border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] py-2 rounded text-[0.625rem] cursor-pointer transition-colors">Back</button>
            <button onClick={() => setStep("status")} className="flex-1 bg-[#34c759] hover:bg-[#2db84e] text-white py-2 rounded text-[0.625rem] cursor-pointer transition-colors shadow-sm flex items-center justify-center gap-1">
              <Package size={10} /> Pay & Redeem — {formatCurrency(shippingCost + insuranceCost)}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Status */}
      {step === "status" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-4 text-center">
            <div className="w-10 h-10 bg-[#34c759]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={20} className="text-[#34c759]" />
            </div>
            <h2 className="text-[0.8125rem] text-[#1c1c1e] mb-0.5">Redemption Confirmed!</h2>
            <p className="text-[0.5625rem] text-[#aeaeb2]">{card.ticker} — {card.name}</p>
            <p className="text-[0.5rem] text-[#c8c8cc] mt-1">Order #RDM-{Date.now().toString(36).toUpperCase().slice(0, 8)}</p>
          </div>

          {/* Status Timeline */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.625rem] text-[#1c1c1e] mb-3">Shipping Status</h3>
            <div className="space-y-0">
              {[
                { label: "Redemption Confirmed", time: "Mar 2, 2026 · 14:32", done: true, icon: CheckCircle },
                { label: "Processing — Card removed from vault", time: "Estimated: Mar 3", done: false, icon: Clock, active: true },
                { label: "Shipped via FedEx Priority", time: "Estimated: Mar 4", done: false, icon: Truck },
                { label: "Delivered", time: "Estimated: Mar 6-7", done: false, icon: Package },
              ].map((s, i) => (
                <div key={i} className="flex gap-2.5">
                  <div className="flex flex-col items-center">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${s.done ? "bg-[#34c759]" : s.active ? "bg-[#0f172a]" : "bg-[#f2f2f7]"}`}>
                      <s.icon size={9} className={s.done ? "text-white" : s.active ? "text-white" : "text-[#c8c8cc]"} />
                    </div>
                    {i < 3 && <div className={`w-px h-6 ${s.done ? "bg-[#34c759]" : "bg-[#eeeef0]"}`} />}
                  </div>
                  <div className="pb-3">
                    <p className={`text-[0.5625rem] ${s.done || s.active ? "text-[#1c1c1e]" : "text-[#aeaeb2]"}`}>{s.label}</p>
                    <p className="text-[0.4375rem] text-[#c8c8cc]">{s.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#fafbfc] rounded p-2 mt-2 text-center">
              <p className="text-[0.4375rem] text-[#aeaeb2]">Tracking: <span className="text-[#636366] font-[JetBrains_Mono,monospace]">Pending assignment</span></p>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => navigate("/portfolio")} className="flex-1 bg-[#0f172a] hover:bg-[#1e293b] text-white py-2 rounded text-[0.625rem] cursor-pointer transition-colors">Back to Portfolio</button>
            <button onClick={() => navigate("/markets")} className="flex-1 border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] py-2 rounded text-[0.625rem] cursor-pointer transition-colors">Browse Markets</button>
          </div>
        </div>
      )}
    </div>
  );
}