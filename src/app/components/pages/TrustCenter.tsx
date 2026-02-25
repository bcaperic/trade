import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton } from "../WireframeBox";
import { Shield, Lock, Eye, Users, FileCheck, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

export function TrustCenter() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-4 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">I. Trust Center (Info-Only)</h2>
        <div className="max-w-2xl mx-auto space-y-3">
          <WireframeBox label="Trust Header" className="h-14" />
          <div className="flex gap-2 items-stretch">
            <WireframeBox label="1. Verification" className="flex-1 h-16" dashed={false} />
            <div className="flex items-center text-[#c8c8cc]">→</div>
            <WireframeBox label="2. Escrow" className="flex-1 h-16" dashed={false} />
            <div className="flex items-center text-[#c8c8cc]">→</div>
            <WireframeBox label="3. Settlement" className="flex-1 h-16" dashed={false} />
          </div>
          <WireframeBox label="Seller Verification" className="h-12" />
          <WireframeBox label="Asset Authentication" className="h-12" />
          <WireframeBox label="Dispute Resolution" className="h-12" />
          <WireframeBox label="Insurance" className="h-12" />
          <WireframeBox label="FAQ (collapsible)" className="h-20" />
        </div>
      </div>
    );
  }

  const faqs = [
    { q: "What happens if a seller doesn't deliver?", a: "Funds remain in escrow and are returned after a 7-day grace period." },
    { q: "Can I cancel a purchase?", a: "Yes, within 24 hours for a full refund." },
    { q: "How are physical assets stored?", a: "In bonded, insured warehouses with 24/7 security and climate control." },
    { q: "Is my personal data safe?", a: "Encrypted at rest and in transit. GDPR and SOC 2 compliant." },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 font-[Inter,sans-serif]">
      <div className="text-center mb-8">
        <Shield size={24} className="text-[#34c759] mx-auto mb-3" />
        <h1 className="text-[1.125rem] text-[#1c1c1e]">Trust & Safety</h1>
        <p className="text-[0.8125rem] text-[#8e8e93] mt-1">
          How FracTrade protects every transaction.
        </p>
      </div>

      {/* 3-Step Timeline */}
      <div className="bg-white border border-[#e8e8ec] rounded p-5 mb-6">
        <h2 className="text-[0.8125rem] text-[#1c1c1e] mb-4">Settlement Flow</h2>
        <div className="flex items-stretch gap-0">
          {[
            { step: "1", title: "Verification", desc: "Buyer identity and seller KYC confirmed. Asset documents audited.", color: "#007aff" },
            { step: "2", title: "Escrow", desc: "Funds held securely in escrow. Not released to seller until verified.", color: "#ff9500" },
            { step: "3", title: "Settlement", desc: "Fractional ownership transferred. Funds released. Transaction recorded.", color: "#34c759" },
          ].map((item, i) => (
            <div key={item.step} className="flex-1 text-center relative">
              {i > 0 && <div className="absolute left-0 top-4 w-full h-px bg-[#e8e8ec] -translate-x-1/2" />}
              <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-[0.75rem] text-white relative z-10`} style={{ backgroundColor: item.color }}>
                {item.step}
              </div>
              <h3 className="text-[0.8125rem] text-[#1c1c1e]">{item.title}</h3>
              <p className="text-[0.6875rem] text-[#8e8e93] mt-0.5 px-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div className="space-y-2 mb-6">
        {[
          { icon: Users, title: "Seller Verification", desc: "KYC identity check, business registration, and track record review. Unverified sellers clearly labeled." },
          { icon: Eye, title: "Asset Authentication", desc: "Independent third-party appraisals. Certificates, provenance, and insurance stored on-platform." },
          { icon: FileCheck, title: "Dispute Resolution", desc: "Dedicated team for transaction disputes. 24h cancellation policy. Full refund for unverified assets." },
          { icon: Shield, title: "Insurance & Coverage", desc: "Mandatory insurance proportional to asset value. Physical assets in certified, insured facilities." },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-[#e8e8ec] rounded p-4 flex gap-3">
            <div className="w-7 h-7 bg-[#f2f2f7] rounded flex items-center justify-center flex-shrink-0">
              <item.icon size={14} className="text-[#636366]" />
            </div>
            <div>
              <h3 className="text-[0.8125rem] text-[#1c1c1e]">{item.title}</h3>
              <p className="text-[0.75rem] text-[#8e8e93] mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="text-[0.8125rem] text-[#1c1c1e] mb-3">FAQ</h2>
        <div className="space-y-1">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left cursor-pointer hover:bg-[#fafbfc] transition-colors"
              >
                <span className="text-[0.8125rem] text-[#1c1c1e]">{faq.q}</span>
                <ChevronDown size={14} className={`text-[#aeaeb2] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-3">
                  <p className="text-[0.75rem] text-[#8e8e93]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <div className="flex justify-center gap-2">
          <button onClick={() => navigate("/explore")} className="bg-[#0f172a] text-white px-5 py-2 rounded text-[0.8125rem] flex items-center gap-1.5 cursor-pointer">
            Explore Markets <ArrowRight size={12} />
          </button>
          <button onClick={() => navigate("/kyc")} className="border border-[#d4d4d8] text-[#636366] px-5 py-2 rounded text-[0.8125rem] cursor-pointer">
            Start KYC
          </button>
        </div>
      </div>
    </div>
  );
}
