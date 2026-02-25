import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton } from "../WireframeBox";
import { ShieldCheck, FileText, Camera, Clock, CheckCircle, AlertTriangle } from "lucide-react";

export function KYCNotice() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-4 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">H. KYC Notice (Info-Only)</h2>
        <div className="max-w-lg mx-auto space-y-3">
          <WireframeBox label="KYC Header — Why verification is needed" className="h-14" />
          <WireframeBox label="Step 1: Identity Document" className="h-12" dashed={false} />
          <WireframeBox label="Step 2: Selfie / Liveness" className="h-12" dashed={false} />
          <WireframeBox label="Step 3: Address Proof" className="h-12" dashed={false} />
          <WireframeBox label="Processing Time" className="h-10" />
          <div className="flex gap-2">
            <WireframeButton>Pending</WireframeButton>
            <WireframeButton primary>Verified</WireframeButton>
            <WireframeButton>Rejected</WireframeButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-10 font-[Inter,sans-serif]">
      <div className="text-center mb-8">
        <ShieldCheck size={24} className="text-[#007aff] mx-auto mb-3" />
        <h1 className="text-[1.125rem] text-[#1c1c1e]">Identity Verification (KYC)</h1>
        <p className="text-[0.8125rem] text-[#8e8e93] mt-1 max-w-md mx-auto">
          Required for all trading activity on FracTrade. Protects all participants.
        </p>
      </div>

      <div className="space-y-3 mb-8">
        {[
          { icon: FileText, step: "1", title: "Identity Document", desc: "Passport, national ID, or driver's license. Must be valid.", color: "#007aff" },
          { icon: Camera, step: "2", title: "Selfie Verification", desc: "Real-time selfie matched against your ID. Liveness detection enabled.", color: "#007aff" },
          { icon: ShieldCheck, step: "3", title: "Address Proof", desc: "Utility bill or bank statement from the last 3 months.", color: "#007aff" },
        ].map((item, i) => (
          <div key={item.step} className="bg-white border border-[#e8e8ec] rounded p-4 flex gap-3">
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#007aff]/10 flex items-center justify-center">
                <item.icon size={14} className="text-[#007aff]" />
              </div>
              {i < 2 && <div className="absolute left-1/2 top-8 w-px h-3 bg-[#e8e8ec] -translate-x-1/2" />}
            </div>
            <div>
              <p className="text-[0.6875rem] text-[#007aff] uppercase tracking-wider">Step {item.step}</p>
              <h3 className="text-[0.875rem] text-[#1c1c1e]">{item.title}</h3>
              <p className="text-[0.75rem] text-[#8e8e93] mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#f2f2f7] rounded p-3 flex items-start gap-2 mb-6">
        <Clock size={12} className="text-[#8e8e93] mt-0.5" />
        <div>
          <p className="text-[0.75rem] text-[#636366]">Processing: 15–30 min typical, up to 24h for manual review.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="border border-[#ff9500]/30 bg-[#ff9500]/5 rounded p-3 text-center">
          <Clock size={14} className="text-[#ff9500] mx-auto mb-1" />
          <p className="text-[0.6875rem] text-[#e65100]">Pending</p>
        </div>
        <div className="border border-[#34c759]/30 bg-[#34c759]/5 rounded p-3 text-center">
          <CheckCircle size={14} className="text-[#34c759] mx-auto mb-1" />
          <p className="text-[0.6875rem] text-[#1b8a3e]">Verified</p>
        </div>
        <div className="border border-[#ff3b30]/30 bg-[#ff3b30]/5 rounded p-3 text-center">
          <AlertTriangle size={14} className="text-[#ff3b30] mx-auto mb-1" />
          <p className="text-[0.6875rem] text-[#c62828]">Action Req.</p>
        </div>
      </div>

      <div className="text-center space-y-2">
        <button onClick={() => navigate("/auth")} className="bg-[#0f172a] text-white px-6 py-2.5 rounded text-[0.8125rem] cursor-pointer">
          Start Verification
        </button>
        <p className="text-[0.75rem] text-[#aeaeb2]">
          Need help? <button onClick={() => navigate("/trust")} className="text-[#007aff] hover:underline cursor-pointer">Trust Center</button>
        </p>
      </div>
    </div>
  );
}
