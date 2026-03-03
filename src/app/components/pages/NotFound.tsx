import { useNavigate } from "react-router";
import { ArrowLeft, Layers } from "lucide-react";

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 pb-20 md:pb-0 font-[Inter,sans-serif]">
      <div className="text-center">
        <div className="w-8 h-8 bg-[#f2f2f7] rounded flex items-center justify-center mx-auto mb-3">
          <Layers size={14} className="text-[#aeaeb2]" />
        </div>
        <p className="text-[2rem] text-[#eeeef0] font-[JetBrains_Mono,monospace] mb-1">404</p>
        <h1 className="text-[0.875rem] text-[#1c1c1e] mb-0.5">Page not found</h1>
        <p className="text-[0.5625rem] text-[#aeaeb2] mb-4">This card isn't in our vault.</p>
        <button onClick={() => navigate("/")} className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-4 py-1.5 rounded text-[0.625rem] cursor-pointer transition-colors flex items-center gap-1 mx-auto">
          <ArrowLeft size={10} /> Back to Home
        </button>
      </div>
    </div>
  );
}