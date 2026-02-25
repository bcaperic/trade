import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton } from "../WireframeBox";
import { Mail, Lock, User, ArrowRight, Activity } from "lucide-react";
import { useState } from "react";

export function Auth() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-4 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">G. Auth (Login / Signup)</h2>
        <div className="max-w-sm mx-auto space-y-3">
          <WireframeBox label="Toggle: Sign In | Sign Up" className="h-10" />
          <WireframeBox label="Email Input" className="h-10 !p-1" />
          <WireframeBox label="Password Input" className="h-10 !p-1" />
          <WireframeBox label="Full Name (signup)" className="h-10 !p-1" dashed />
          <WireframeButton primary className="w-full">Submit</WireframeButton>
          <WireframeBox label="Social: Google | Apple" className="h-10" />
          <WireframeBox label="Forgot Password" className="h-6" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-10 font-[Inter,sans-serif]">
      <div className="w-full max-w-sm">
        <div className="text-center mb-5">
          <div className="w-8 h-8 bg-[#0f172a] rounded flex items-center justify-center mx-auto mb-3">
            <Activity size={14} className="text-white" />
          </div>
          <h1 className="text-[0.9375rem] text-[#1c1c1e]">{isLogin ? "Sign in to FracTrade" : "Create your account"}</h1>
          <p className="text-[0.6875rem] text-[#aeaeb2] mt-0.5">
            {isLogin ? "Access your trading account" : "Start trading fractional assets"}
          </p>
        </div>

        <div className="flex gap-px bg-[#eeeef0] rounded p-px mb-4">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-all ${isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sign In</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-all ${!isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sign Up</button>
        </div>

        <div className="space-y-3">
          {!isLogin && (
            <div>
              <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Full Name</label>
              <div className="flex items-center bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 gap-2 focus-within:border-[#0f172a] transition-colors">
                <User size={14} className="text-[#aeaeb2]" />
                <input type="text" placeholder="John Doe" className="bg-transparent text-[0.8125rem] outline-none w-full text-[#1c1c1e]" />
              </div>
            </div>
          )}
          <div>
            <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Email</label>
            <div className="flex items-center bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 gap-2 focus-within:border-[#0f172a] transition-colors">
              <Mail size={14} className="text-[#aeaeb2]" />
              <input type="email" placeholder="you@example.com" className="bg-transparent text-[0.8125rem] outline-none w-full text-[#1c1c1e]" />
            </div>
          </div>
          <div>
            <label className="text-[0.6875rem] text-[#8e8e93] uppercase tracking-wider block mb-1">Password</label>
            <div className="flex items-center bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2 gap-2 focus-within:border-[#0f172a] transition-colors">
              <Lock size={14} className="text-[#aeaeb2]" />
              <input type="password" placeholder="••••••••" className="bg-transparent text-[0.8125rem] outline-none w-full text-[#1c1c1e]" />
            </div>
          </div>
          {isLogin && (
            <div className="text-right">
              <button className="text-[0.75rem] text-[#007aff] hover:underline cursor-pointer">Forgot password?</button>
            </div>
          )}
          <button onClick={() => navigate("/explore")} className="w-full bg-[#0f172a] text-white py-2.5 rounded text-[0.8125rem] hover:bg-[#1e293b] cursor-pointer flex items-center justify-center gap-1.5">
            {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={14} />
          </button>
        </div>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-[#e8e8ec]" />
          <span className="text-[0.6875rem] text-[#c8c8cc]">or</span>
          <div className="flex-1 h-px bg-[#e8e8ec]" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center gap-1.5 bg-white border border-[#e8e8ec] rounded py-2 text-[0.8125rem] text-[#3a3a3c] hover:bg-[#f2f2f7] cursor-pointer">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Google
          </button>
          <button className="flex items-center justify-center gap-1.5 bg-white border border-[#e8e8ec] rounded py-2 text-[0.8125rem] text-[#3a3a3c] hover:bg-[#f2f2f7] cursor-pointer">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            Apple
          </button>
        </div>
      </div>
    </div>
  );
}