import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-4 font-[Inter,sans-serif]">
      <div className="text-center">
        <p className="text-[3rem] text-[#e8e8ec] font-[JetBrains_Mono,monospace] mb-1">404</p>
        <h1 className="text-[1rem] text-[#1c1c1e] mb-1">Page Not Found</h1>
        <p className="text-[0.8125rem] text-[#8e8e93] mb-5">This page doesn't exist.</p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#0f172a] text-white px-4 py-2 rounded text-[0.8125rem] cursor-pointer flex items-center gap-1.5 mx-auto"
        >
          <ArrowLeft size={14} /> Home
        </button>
      </div>
    </div>
  );
}
