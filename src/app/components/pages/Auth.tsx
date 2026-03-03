import { useNavigate } from "react-router";
import { Mail, Lock, User, ArrowRight, Layers } from "lucide-react";
import { useState } from "react";

export function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-3 sm:px-4 py-8 pb-20 md:pb-8 font-[Inter,sans-serif]">
      <div className="w-full max-w-xs sm:max-w-xs">
        <div className="text-center mb-5">
          <div className="w-8 h-8 bg-[#0f172a] rounded flex items-center justify-center mx-auto mb-3">
            <Layers size={14} className="text-white" />
          </div>
          <h1 className="text-[0.875rem] text-[#1c1c1e]">{isLogin ? "Sign in to FracX" : "Create your account"}</h1>
          <p className="text-[0.5625rem] text-[#aeaeb2] mt-0.5">
            {isLogin ? "Access your trading portfolio" : "Start trading fractional shares"}
          </p>
        </div>

        <div className="flex gap-px bg-[#eeeef0] rounded p-px mb-4">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-1.5 rounded text-[0.625rem] cursor-pointer transition-all ${isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sign In</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-1.5 rounded text-[0.625rem] cursor-pointer transition-all ${!isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sign Up</button>
        </div>

        <div className="bg-white border border-[#e8e8ec] rounded p-4 space-y-3">
          {!isLogin && (
            <div>
              <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">Full Name</label>
              <div className="flex items-center gap-2 bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 focus-within:border-[#0f172a] focus-within:shadow-sm transition-all">
                <User size={11} className="text-[#aeaeb2]" />
                <input type="text" placeholder="John Doe" className="bg-transparent text-[0.625rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
              </div>
            </div>
          )}
          <div>
            <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">Email</label>
            <div className="flex items-center gap-2 bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 focus-within:border-[#0f172a] focus-within:shadow-sm transition-all">
              <Mail size={11} className="text-[#aeaeb2]" />
              <input type="email" placeholder="you@example.com" className="bg-transparent text-[0.625rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
            </div>
          </div>
          <div>
            <label className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-0.5">Password</label>
            <div className="flex items-center gap-2 bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 focus-within:border-[#0f172a] focus-within:shadow-sm transition-all">
              <Lock size={11} className="text-[#aeaeb2]" />
              <input type="password" placeholder="••••••••" className="bg-transparent text-[0.625rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
            </div>
          </div>
          <button onClick={() => navigate("/markets")} className="w-full bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] text-white py-2 rounded text-[0.625rem] cursor-pointer transition-colors shadow-sm flex items-center justify-center gap-1">
            {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={10} />
          </button>
        </div>

        <p className="text-[0.4375rem] text-[#c8c8cc] text-center mt-3">
          Demo only — no real accounts or data stored.
        </p>
      </div>
    </div>
  );
}