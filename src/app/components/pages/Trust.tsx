import { useNavigate } from "react-router";
import { Shield, Lock, Package, DollarSign, ArrowRight, CheckCircle, Eye, AlertTriangle, Layers } from "lucide-react";

export function Trust() {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4 lg:px-6 py-5 sm:py-6 pb-20 md:pb-6 font-[Inter,sans-serif]">
      <div className="text-center mb-6">
        <div className="w-8 h-8 bg-[#0f172a] rounded flex items-center justify-center mx-auto mb-3">
          <Shield size={14} className="text-white" />
        </div>
        <h1 className="text-[1.125rem] text-[#1c1c1e]">How FracX Works</h1>
        <p className="text-[0.6875rem] text-[#aeaeb2] mt-0.5 max-w-md mx-auto">From vault custody to fractional trading to physical redemption — here's how the platform operates.</p>
      </div>

      {/* 3-Step Flow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {[
          { icon: Lock, title: "1. Custody & Vaulting", desc: "Every card is graded by PSA/BGS, stored in a certified vault (PWCC, CGC), and fully insured. Each card is split into 100 tradeable shares." },
          { icon: Layers, title: "2. Trade Shares", desc: "Buy and sell shares instantly through our AMM liquidity engine. No counterparty matching needed. 0.5% trading fee per transaction." },
          { icon: Package, title: "3. Redeem Physical Card", desc: "Once you own 100/100 shares, redeem the actual card shipped from the vault to your door. Shipping cost paid by you." },
        ].map((step, i) => (
          <div key={i} className="bg-white border border-[#e8e8ec] rounded p-4">
            <step.icon size={16} className="text-[#0f172a] mb-2" />
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-1">{step.title}</h3>
            <p className="text-[0.5625rem] text-[#8e8e93] leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Fees */}
      <div className="bg-white border border-[#e8e8ec] rounded p-4 mb-4">
        <h2 className="text-[0.75rem] text-[#1c1c1e] mb-3 flex items-center gap-1.5"><DollarSign size={13} /> Fee Structure</h2>
        <div className="space-y-1.5">
          {[
            { label: "Trading Fee", value: "0.5% per transaction", note: "Applied on every buy/sell trade." },
            { label: "Listing Fee", value: "Free", note: "No cost for card owners to list their card on the exchange." },
            { label: "Redemption Shipping", value: "$45 + insurance", note: "Paid by the redeemer. FedEx Priority with full value insurance." },
            { label: "Vault Storage", value: "Included", note: "No separate vault fees. Covered by trading fees." },
          ].map((f) => (
            <div key={f.label} className="flex items-start gap-3 py-1.5 border-b border-[#f5f5f7] last:border-b-0">
              <span className="text-[0.5625rem] text-[#1c1c1e] w-32 flex-shrink-0">{f.label}</span>
              <span className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] w-36 flex-shrink-0">{f.value}</span>
              <span className="text-[0.5rem] text-[#aeaeb2]">{f.note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { icon: Shield, title: "Vault Custody", desc: "All cards stored in PSA/PWCC/CGC certified vaults with 24/7 monitoring." },
          { icon: Eye, title: "Transparent Pricing", desc: "Real-time share prices visible to all. No hidden spreads." },
          { icon: CheckCircle, title: "Graded & Authenticated", desc: "Only PSA/BGS graded cards accepted. Certification verified on-chain." },
          { icon: Lock, title: "Insurance Coverage", desc: "Full card value insured during vault storage and in-transit shipping." },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-[#e8e8ec] rounded p-3 flex gap-2.5">
            <item.icon size={14} className="text-[#34c759] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[0.5625rem] text-[#1c1c1e] mb-0.5">{item.title}</h3>
              <p className="text-[0.5rem] text-[#aeaeb2] leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Disclaimer */}
      <div className="bg-[#fff8e6] border border-[#ffd60a]/20 rounded p-3 mb-4">
        <div className="flex items-start gap-2">
          <AlertTriangle size={13} className="text-[#ff9500] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-[0.5625rem] text-[#1c1c1e] mb-0.5">Risk Disclaimer</h3>
            <p className="text-[0.5rem] text-[#8e8e93] leading-relaxed">
              Trading fractional shares involves risk. Asset values fluctuate based on market conditions, player performance, and collector demand. Past performance does not guarantee future results. This is a demo platform — no real assets or funds are involved.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button onClick={() => navigate("/markets")} className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-5 py-2 rounded text-[0.625rem] cursor-pointer transition-colors flex items-center gap-1.5 mx-auto">
          Explore Markets <ArrowRight size={10} />
        </button>
      </div>
    </div>
  );
}