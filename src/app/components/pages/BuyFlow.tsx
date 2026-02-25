import { useParams, useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton } from "../WireframeBox";
import { ASSETS, formatCurrency } from "../mockData";
import { ArrowLeft, CreditCard, Coins, Lock, CheckCircle2, Info, Shield, CheckCircle } from "lucide-react";
import { useState } from "react";

type Step = "review" | "payment" | "confirm";

export function BuyFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isWireframe, mode } = useViewMode();
  const asset = ASSETS.find((a) => a.id === id) || ASSETS[0];
  const pricePerUnit = asset.price / asset.totalUnits;

  const [step, setStep] = useState<Step>("review");
  const [units, setUnits] = useState(5);
  const [confirmed, setConfirmed] = useState(false);

  const subtotal = units * pricePerUnit;
  const platformFee = subtotal * 0.015;
  const escrowFee = subtotal * 0.005;
  const total = subtotal + platformFee + escrowFee;
  const ownership = ((units / asset.totalUnits) * 100).toFixed(3);

  const steps: Step[] = ["review", "payment", "confirm"];
  const stepLabels = { review: "Review Order", payment: "Payment", confirm: "Confirm" };

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-3 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">D. Buy Flow — Step Confirmation</h2>
        <WireframeButton onClick={() => navigate(`/asset/${asset.id}`)}>← Back</WireframeButton>
        <div className="flex gap-1 mb-2">
          {["1. Review", "2. Payment", "3. Confirm"].map((s) => (
            <WireframeButton key={s} primary={s === "1. Review"}>{s}</WireframeButton>
          ))}
        </div>
        <div className="max-w-md mx-auto space-y-2">
          <WireframeBox label="Asset: Ticker · Name · Price" className="h-10 !p-1" />
          <WireframeBox label="Quantity input + quick select" className="h-14 !p-1" />
          <WireframeBox label="Receipt: Subtotal / Platform 1.5% / Escrow 0.5% / Total" className="h-20" />
          <WireframeBox label="Payment: Fiat ✓ / Stablecoin (disabled)" className="h-12 !p-1" />
          <WireframeButton primary className="w-full">Continue</WireframeButton>
          <WireframeBox label="Escrow notice" className="h-8 !p-1" />
        </div>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="max-w-xs mx-auto px-4 py-14 text-center font-[Inter,sans-serif]">
        <div className="w-10 h-10 bg-[#34c759]/10 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 size={20} className="text-[#34c759]" />
        </div>
        <h2 className="text-[0.9375rem] text-[#1c1c1e] mb-0.5">Order Confirmed</h2>
        <p className="text-[0.6875rem] text-[#8e8e93] mb-0.5">Bought {units} {asset.unit} of {asset.ticker}</p>
        <p className="text-[0.875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums mb-4">{formatCurrency(total)}</p>
        <div className="bg-[#fafbfc] border border-[#eeeef0] rounded p-3 mb-4 text-left space-y-1">
          {[
            { l: "Order ID", v: `ORD-${Date.now().toString(36).toUpperCase()}` },
            { l: "Asset", v: `${asset.ticker} — ${asset.name}` },
            { l: "Ownership", v: `${ownership}%` },
            { l: "Settlement", v: "Pending escrow verification" },
          ].map((r) => (
            <div key={r.l} className="flex justify-between text-[0.5625rem]">
              <span className="text-[#aeaeb2]">{r.l}</span>
              <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums text-right max-w-[55%] truncate">{r.v}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-center">
          <button onClick={() => navigate("/portfolio")} className="bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] text-white px-4 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-colors">View Portfolio</button>
          <button onClick={() => navigate("/explore")} className="border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] active:bg-[#e8e8ec] px-4 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-colors">Back to Markets</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-5 font-[Inter,sans-serif]">
      <button onClick={() => navigate(`/asset/${asset.id}`)} className="flex items-center gap-1 text-[0.6875rem] text-[#aeaeb2] hover:text-[#636366] mb-3 cursor-pointer transition-colors">
        <ArrowLeft size={12} /> Back to {asset.ticker}
      </button>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex items-center gap-1.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.5rem] transition-colors ${
                steps.indexOf(step) > i ? "bg-[#34c759] text-white" :
                steps.indexOf(step) === i ? "bg-[#0f172a] text-white" :
                "bg-[#f2f2f7] text-[#c8c8cc]"
              }`}>
                {steps.indexOf(step) > i ? "✓" : i + 1}
              </div>
              <span className={`text-[0.5625rem] hidden sm:inline transition-colors ${steps.indexOf(step) >= i ? "text-[#1c1c1e]" : "text-[#c8c8cc]"}`}>{stepLabels[s]}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px mx-2 transition-colors ${steps.indexOf(step) > i ? "bg-[#34c759]" : "bg-[#eeeef0]"}`} />}
          </div>
        ))}
      </div>

      {/* Step: Review */}
      {step === "review" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#f5f5f7]">
              <div className="w-7 h-7 rounded overflow-hidden bg-[#f2f2f7]">
                <img src={asset.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                  {asset.sellerVerified && <CheckCircle size={8} className="text-[#34c759]" />}
                </div>
                <p className="text-[0.6875rem] text-[#1c1c1e] truncate">{asset.name}</p>
              </div>
              <div className="text-right">
                <p className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(pricePerUnit)}</p>
                <p className="text-[0.4375rem] text-[#aeaeb2]">per {asset.unit === "grams" ? "gram" : "share"}</p>
              </div>
            </div>

            <div className="mb-3">
              <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Quantity ({asset.unit})</label>
              <input
                type="number" min={1} max={asset.availableUnits} value={units}
                onChange={(e) => setUnits(Math.min(asset.availableUnits, Math.max(1, Number(e.target.value))))}
                className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.75rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all"
              />
              <div className="flex gap-0.5 mt-1.5">
                {[1, 5, 10, 25, 50].map((u) => (
                  <button key={u} onClick={() => setUnits(u)} className={`flex-1 py-0.5 rounded text-[0.5rem] cursor-pointer transition-all ${units === u ? "bg-[#0f172a] text-white shadow-sm" : "bg-[#f2f2f7] text-[#8e8e93] hover:bg-[#eeeef0] hover:text-[#636366]"}`}>
                    {u}
                  </button>
                ))}
              </div>
              <p className="text-[0.4375rem] text-[#c8c8cc] mt-1">Max available: {asset.availableUnits.toLocaleString()} {asset.unit}</p>
            </div>

            <div className="bg-[#fafbfc] rounded p-2.5 space-y-1">
              {[
                { l: `${units} × ${formatCurrency(pricePerUnit)}`, v: formatCurrency(subtotal) },
                { l: "Platform fee (1.5%)", v: formatCurrency(platformFee), tip: true },
                { l: "Escrow fee (0.5%)", v: formatCurrency(escrowFee), tip: true },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.625rem]">
                  <span className="text-[#aeaeb2] flex items-center gap-0.5">
                    {r.l}
                    {r.tip && <Info size={8} className="text-[#d4d4d8]" />}
                  </span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#eeeef0] pt-1 flex justify-between">
                <span className="text-[0.6875rem] text-[#1c1c1e]">Estimated Total</span>
                <span className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
          <button onClick={() => setStep("payment")} className="w-full bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] text-white py-2 rounded text-[0.6875rem] cursor-pointer transition-colors shadow-sm">
            Continue to Payment
          </button>
        </div>
      )}

      {/* Step: Payment */}
      {step === "payment" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-2">Payment Method</h3>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 border-2 border-[#0f172a] rounded px-3 py-2.5 bg-[#fafbfc] cursor-pointer">
                <CreditCard size={14} className="text-[#1c1c1e]" />
                <div className="flex-1">
                  <p className="text-[0.6875rem] text-[#1c1c1e]">Fiat Currency (USD)</p>
                  <p className="text-[0.5rem] text-[#aeaeb2]">Credit card, bank transfer, or wire</p>
                </div>
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#0f172a] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#0f172a] rounded-full" />
                </div>
              </div>
              <div className="flex items-center gap-2.5 border border-[#e8e8ec] rounded px-3 py-2.5 opacity-40 cursor-not-allowed relative">
                <Coins size={14} className="text-[#aeaeb2]" />
                <div className="flex-1">
                  <p className="text-[0.6875rem] text-[#aeaeb2]">Stablecoin (USDC/USDT)</p>
                  <p className="text-[0.5rem] text-[#c8c8cc]">Crypto stablecoin payment</p>
                </div>
                <span className="text-[0.4375rem] bg-[#ff9500]/15 text-[#ff9500] px-1 py-0.5 rounded absolute top-1.5 right-1.5">Coming Soon</span>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfc] border border-[#eeeef0] rounded p-2.5 flex justify-between text-[0.6875rem]">
            <span className="text-[#8e8e93]">Amount due</span>
            <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep("review")} className="flex-1 border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] active:bg-[#e8e8ec] py-2 rounded text-[0.6875rem] cursor-pointer transition-colors">Back</button>
            <button onClick={() => setStep("confirm")} className="flex-1 bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] text-white py-2 rounded text-[0.6875rem] cursor-pointer transition-colors shadow-sm">Review Order</button>
          </div>
        </div>
      )}

      {/* Step: Confirm */}
      {step === "confirm" && (
        <div className="space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-2">Order Summary</h3>
            <div className="bg-[#fafbfc] rounded p-2.5 space-y-1">
              {[
                { l: "Asset", v: `${asset.ticker} — ${asset.name}` },
                { l: "Quantity", v: `${units} ${asset.unit}` },
                { l: "Ownership", v: `${ownership}%` },
                { l: "Unit Price", v: formatCurrency(pricePerUnit) },
                { l: "Subtotal", v: formatCurrency(subtotal) },
                { l: "Fees (2.0%)", v: formatCurrency(platformFee + escrowFee) },
                { l: "Payment", v: "Fiat (USD)" },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.625rem] py-px">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums text-right max-w-[55%] truncate">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#eeeef0] pt-1.5 flex justify-between">
                <span className="text-[0.75rem] text-[#1c1c1e]">Total</span>
                <span className="text-[0.875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-1.5 text-[0.5rem] text-[#c8c8cc]">
            <Shield size={9} className="text-[#34c759] mt-px flex-shrink-0" />
            <span>Funds held in escrow until asset is verified and settlement complete. Full refund available within 24 hours of order placement.</span>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setStep("payment")} className="flex-1 border border-[#d4d4d8] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] active:bg-[#e8e8ec] py-2 rounded text-[0.6875rem] cursor-pointer transition-colors">Back</button>
            <button
              onClick={() => mode === "prototype" ? setConfirmed(true) : navigate("/portfolio")}
              className="flex-1 bg-[#34c759] hover:bg-[#2db84e] active:bg-[#28a745] text-white py-2 rounded text-[0.6875rem] cursor-pointer flex items-center justify-center gap-1 transition-colors shadow-sm"
            >
              <Lock size={10} /> Confirm — {formatCurrency(total)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
