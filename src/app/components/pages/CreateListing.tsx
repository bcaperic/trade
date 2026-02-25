import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton } from "../WireframeBox";
import { CATEGORIES } from "../mockData";
import { Upload, Info, CheckCircle, AlertTriangle } from "lucide-react";
import { useState } from "react";

export function CreateListing() {
  const { isWireframe, mode } = useViewMode();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [ticker, setTicker] = useState("");
  const [category, setCategory] = useState("");
  const [value, setValue] = useState("");
  const [totalUnits, setTotalUnits] = useState("");
  const [unitType, setUnitType] = useState("shares");

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-4 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">E. Sell / Create Listing</h2>
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-3 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <WireframeBox label="Asset Name" className="h-10 !p-1" />
              <WireframeBox label="Ticker Symbol" className="h-10 !p-1" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <WireframeBox label="Category" className="h-10 !p-1" />
              <WireframeBox label="Type (Tangible/Intangible)" className="h-10 !p-1" />
            </div>
            <WireframeBox label="Description" className="h-16 !p-1" />
            <div className="grid grid-cols-3 gap-3">
              <WireframeBox label="Value (USD)" className="h-10 !p-1" />
              <WireframeBox label="Total Units" className="h-10 !p-1" />
              <WireframeBox label="Unit Type" className="h-10 !p-1" />
            </div>
            <WireframeBox label="Min Fraction %" className="h-10 !p-1" />
            <WireframeBox label="Image Upload" className="h-16 !p-1" />
            <WireframeBox label="Verification Documents (KYC widget)" className="h-14 !p-1" />
            <WireframeButton primary className="w-full">Submit Listing</WireframeButton>
          </div>
          <div className="col-span-2 space-y-3">
            <WireframeBox label="Preview: Markets Table Row" className="h-20">
              <p className="text-[0.55rem] text-[#aeaeb2] mt-1">Shows how asset will appear in Markets</p>
            </WireframeBox>
            <WireframeBox label="KYC Notice" className="h-14" />
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-sm mx-auto px-4 py-16 text-center font-[Inter,sans-serif]">
        <div className="w-12 h-12 bg-[#007aff]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload size={20} className="text-[#007aff]" />
        </div>
        <h2 className="text-[1.125rem] text-[#1c1c1e] mb-1">Listing Submitted</h2>
        <p className="text-[0.8125rem] text-[#8e8e93] mb-6">Under review. Verification within 48 hours.</p>
        <div className="flex gap-2 justify-center">
          <button onClick={() => navigate("/portfolio")} className="bg-[#0f172a] text-white px-4 py-2 rounded text-[0.8125rem] cursor-pointer">Portfolio</button>
          <button onClick={() => { setSubmitted(false); setName(""); setTicker(""); }} className="border border-[#d4d4d8] text-[#636366] px-4 py-2 rounded text-[0.8125rem] cursor-pointer">List Another</button>
        </div>
      </div>
    );
  }

  const InputField = ({ label, value, onChange, placeholder, type = "text", half = false }: any) => (
    <div className={half ? "" : "w-full"}>
      <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">{label}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.75rem] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6 font-[Inter,sans-serif]">
      <h1 className="text-[1.125rem] text-[#1c1c1e] mb-1">List Asset</h1>
      <p className="text-[0.8125rem] text-[#8e8e93] mb-5">Create a new listing for fractional trading.</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Form */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-[#e8e8ec] rounded p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <InputField label="Asset Name" value={name} onChange={(e: any) => setName(e.target.value)} placeholder="e.g. Gold Bullion (1 kg)" />
              <InputField label="Ticker" value={ticker} onChange={(e: any) => setTicker(e.target.value)} placeholder="e.g. GOLD" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 text-[0.8125rem] outline-none focus:border-[#0f172a] cursor-pointer">
                  <option value="">Select</option>
                  {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Type</label>
                <select className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 text-[0.8125rem] outline-none focus:border-[#0f172a] cursor-pointer">
                  <option>Tangible</option>
                  <option>Intangible</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Description</label>
              <textarea rows={3} placeholder="Condition, provenance, storage..." className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 text-[0.8125rem] outline-none focus:border-[#0f172a] resize-none" />
            </div>
          </div>

          <div className="bg-white border border-[#e8e8ec] rounded p-4 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Value (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aeaeb2] text-[0.8125rem]">$</span>
                  <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="0.00" className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded pl-7 pr-3 py-2 text-[0.8125rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a]" />
                </div>
              </div>
              <InputField label="Total Units" value={totalUnits} onChange={(e: any) => setTotalUnits(e.target.value)} placeholder="100" type="number" />
              <div>
                <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Unit Type</label>
                <select value={unitType} onChange={(e) => setUnitType(e.target.value)} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 text-[0.8125rem] outline-none focus:border-[#0f172a] cursor-pointer">
                  <option value="shares">Shares</option>
                  <option value="grams">Grams</option>
                  <option value="units">Units</option>
                </select>
              </div>
            </div>
            <InputField label="Minimum Fraction (%)" value="" onChange={() => {}} placeholder="1" type="number" />
          </div>

          <div className="bg-white border border-[#e8e8ec] rounded p-4 space-y-3">
            <div>
              <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Asset Image</label>
              <div className="border border-dashed border-[#d4d4d8] rounded p-5 text-center cursor-pointer hover:border-[#aeaeb2] transition-colors">
                <Upload size={20} className="text-[#c8c8cc] mx-auto mb-1" />
                <p className="text-[0.75rem] text-[#8e8e93]">Drop or click to upload</p>
                <p className="text-[0.625rem] text-[#c8c8cc]">PNG, JPG up to 10MB</p>
              </div>
            </div>
            <div>
              <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Verification Documents</label>
              <div className="border border-[#e8e8ec] rounded p-3 flex items-start gap-2">
                <Info size={12} className="text-[#007aff] mt-0.5" />
                <div>
                  <p className="text-[0.75rem] text-[#636366]">Upload certificates, appraisals, or proof of ownership</p>
                  <p className="text-[0.625rem] text-[#aeaeb2]">Required for verification. PDF or images.</p>
                </div>
              </div>
            </div>
          </div>

          <button onClick={() => mode === "prototype" ? setSubmitted(true) : navigate("/explore")} className="w-full bg-[#0f172a] text-white py-2.5 rounded text-[0.8125rem] cursor-pointer">
            Submit Listing for Review
          </button>
        </div>

        {/* Preview + Notice */}
        <div className="lg:col-span-2 space-y-4">
          {/* Markets Table Preview */}
          <div className="bg-white border border-[#e8e8ec] rounded p-4">
            <h3 className="text-[0.75rem] text-[#8e8e93] uppercase tracking-wider mb-3">Markets Table Preview</h3>
            <div className="border border-[#e8e8ec] rounded overflow-hidden">
              <div className="flex bg-[#fafbfc] border-b border-[#e8e8ec]">
                {["Asset", "Type", "Price", "Available"].map((h) => (
                  <div key={h} className="flex-1 px-2 py-1.5 text-[0.55rem] text-[#aeaeb2] uppercase tracking-wider">{h}</div>
                ))}
              </div>
              <div className="flex px-2 py-2.5">
                <div className="flex-1">
                  <p className="text-[0.75rem] text-[#1c1c1e]">{name || "Asset Name"}</p>
                  <span className="text-[0.6rem] text-[#aeaeb2] font-[JetBrains_Mono,monospace]">{ticker || "TICK"}</span>
                </div>
                <div className="flex-1 text-[0.6875rem]">
                  <span className="bg-[#f2f2f7] text-[#636366] px-1 py-0.5 rounded text-[0.55rem]">Tangible</span>
                </div>
                <div className="flex-1 text-[0.75rem] font-[JetBrains_Mono,monospace] text-[#1c1c1e]">
                  {value ? `$${Number(value).toLocaleString()}` : "$0.00"}
                </div>
                <div className="flex-1 text-[0.75rem] font-[JetBrains_Mono,monospace] text-[#636366]">
                  100%
                </div>
              </div>
            </div>
          </div>

          {/* KYC Notice */}
          <div className="bg-[#fff8f0] border border-[#ffe0b2] rounded p-3 flex items-start gap-2">
            <AlertTriangle size={12} className="text-[#ff9500] mt-0.5" />
            <div>
              <p className="text-[0.75rem] text-[#e65100]">KYC verification required</p>
              <p className="text-[0.6875rem] text-[#ff9500]">
                Complete identity verification before listing goes live.{" "}
                <button onClick={() => navigate("/kyc")} className="underline cursor-pointer">View requirements</button>
              </p>
            </div>
          </div>

          {/* Seller Checklist */}
          <div className="bg-white border border-[#e8e8ec] rounded p-4">
            <h3 className="text-[0.75rem] text-[#8e8e93] uppercase tracking-wider mb-3">Listing Requirements</h3>
            <div className="space-y-2">
              {[
                { label: "Asset name and ticker", done: !!name && !!ticker },
                { label: "Category selected", done: !!category },
                { label: "Value and unit structure", done: !!value && !!totalUnits },
                { label: "Verification documents", done: false },
                { label: "KYC completed", done: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-[0.75rem]">
                  {item.done
                    ? <CheckCircle size={12} className="text-[#34c759]" />
                    : <div className="w-3 h-3 rounded-full border border-[#d4d4d8]" />
                  }
                  <span className={item.done ? "text-[#1c1c1e]" : "text-[#aeaeb2]"}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}