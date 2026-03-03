import { Outlet, useNavigate, useLocation } from "react-router";
import { CARDS, formatCurrency } from "./mockData";
import {
  Search, User, ChevronDown, BarChart3, Wallet, Package, Shield,
  LogIn, Menu, X, Zap, Bell, Layers, Smartphone, Monitor, Home,
} from "lucide-react";
import { useState } from "react";
import { MobileApp } from "./MobileApp";

function TickerStrip() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#fafbfc] border-b border-[#eeeef0] overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex items-center h-8 sm:h-7 px-3 sm:px-4 lg:px-6">
        <span className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider mr-2 sm:mr-3 flex-shrink-0 flex items-center gap-1">
          <Zap size={7} className="text-[#34c759]" /> Live
        </span>
        <div className="flex items-center overflow-x-auto scrollbar-none gap-0 -mx-1">
          {CARDS.map((c, i) => (
            <button key={c.id} onClick={() => navigate(`/card/${c.id}`)} className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-0.5 flex-shrink-0 hover:bg-[#f2f2f7] cursor-pointer transition-colors group">
              <span className="text-[0.5rem] sm:text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] group-hover:text-[#1c1c1e]">{c.ticker}</span>
              <span className="text-[0.5rem] sm:text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(c.price)}</span>
              <span className={`text-[0.4375rem] sm:text-[0.5rem] font-[JetBrains_Mono,monospace] tabular-nums ${c.change24h > 0 ? "text-[#34c759]" : c.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                {c.change24h > 0 ? "+" : ""}{c.change24h.toFixed(2)}%
              </span>
              {i < CARDS.length - 1 && <span className="text-[#eeeef0] ml-0.5 sm:ml-1 hidden sm:inline">|</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");

  const navItems = [
    { path: "/markets", label: "Markets", icon: BarChart3 },
    { path: "/portfolio", label: "Portfolio", icon: Wallet },
    { path: "/redeem", label: "Redeem", icon: Package },
    { path: "/trust", label: "Trust", icon: Shield },
  ];

  const isActive = (path: string) =>
    location.pathname === path ||
    (path === "/markets" && location.pathname.startsWith("/card"));

  const isMobileView = viewMode === "mobile";

  // ─── Mobile Preview Mode ─────────────────────────────
  if (isMobileView) {
    return (
      <div className="fixed inset-0 bg-[#1a1a2e] z-[200] flex flex-col items-center justify-center font-[Inter,sans-serif] overflow-auto py-6">
        {/* Top toggle bar */}
        <div className="flex items-center gap-3 mb-4 flex-shrink-0">
          <div className="flex items-center bg-[#2a2a3e] rounded-full p-0.5">
            <button
              onClick={() => setViewMode("desktop")}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.6875rem] cursor-pointer transition-all text-[#8e8e93] hover:text-white"
            >
              <Monitor size={14} /> Desktop
            </button>
            <button
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.6875rem] cursor-pointer bg-white text-[#1c1c1e] shadow-sm"
            >
              <Smartphone size={14} /> Mobile
            </button>
          </div>
          <span className="text-[0.5625rem] text-[#636366] hidden sm:inline">390 × 844 · iPhone 15 Pro</span>
        </div>

        {/* Phone frame */}
        <div className="bg-[#0a0a0a] rounded-[3rem] p-[10px] shadow-2xl shadow-black/60 relative flex-shrink-0">
          {/* Dynamic Island */}
          <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-full z-[210]" />

          {/* Screen — fully native mobile app */}
          <div className="w-[390px] h-[780px] bg-[#f5f5f7] rounded-[2.5rem] overflow-hidden flex flex-col relative" style={{ transform: "translateZ(0)" }}>
            {/* Status bar area (behind Dynamic Island) */}
            <div className="bg-white pt-[48px] flex-shrink-0">
              {/* Mobile Header */}
              <div className="px-4 h-11 flex items-center justify-between border-b border-[#e8e8ec]">
                <button onClick={() => navigate("/")} className="flex items-center gap-1.5 cursor-pointer">
                  <div className="w-6 h-6 bg-[#0f172a] rounded-lg flex items-center justify-center">
                    <Layers size={12} className="text-white" />
                  </div>
                  <span className="text-[#0f172a] text-[0.875rem] tracking-tight">FracX</span>
                </button>
                <div className="flex items-center gap-1">
                  <button onClick={() => navigate("/auth")} className="w-8 h-8 rounded-full bg-[#f2f2f7] flex items-center justify-center cursor-pointer">
                    <User size={14} className="text-[#636366]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable content — native mobile pages */}
            <main className="flex-1 overflow-y-auto" style={{ WebkitOverflowScrolling: "touch" }}>
              <MobileApp />
            </main>

            {/* Bottom Nav */}
            <nav className="flex-shrink-0 bg-white border-t border-[#e8e8ec] px-2 rounded-b-[2.5rem]">
              <div className="flex items-center justify-around h-[52px] pb-1">
                {[
                  { path: "/", label: "Home", icon: Home },
                  ...navItems,
                ].map((item) => {
                  const Icon = item.icon;
                  const active = item.path === "/" ? location.pathname === "/" : isActive(item.path);
                  return (
                    <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 cursor-pointer transition-colors ${active ? "text-[#0f172a]" : "text-[#aeaeb2]"}`}>
                      <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
                      <span className={`text-[0.5rem] ${active ? "text-[#0f172a]" : "text-[#aeaeb2]"}`}>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </div>
    );
  }

  // ─── Desktop Mode (normal) ───────────────────────────
  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col font-[Inter,sans-serif]">
      {/* Header */}
      <header className="bg-white border-b border-[#e8e8ec] sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 h-12 sm:h-11 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-5">
            <button onClick={() => navigate("/")} className="flex items-center gap-1.5 cursor-pointer group">
              <div className="w-6 h-6 sm:w-5 sm:h-5 bg-[#0f172a] rounded flex items-center justify-center group-hover:bg-[#1e293b] transition-colors">
                <Layers size={12} className="text-white sm:hidden" />
                <Layers size={11} className="text-white hidden sm:block" />
              </div>
              <span className="text-[#0f172a] text-[0.875rem] sm:text-[0.8125rem] tracking-tight">FracX</span>
            </button>
            <div className="h-4 w-px bg-[#e8e8ec] hidden md:block" />
            <nav className="hidden md:flex items-center gap-px">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.path} onClick={() => navigate(item.path)} className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[0.6875rem] transition-all cursor-pointer ${isActive(item.path) ? "bg-[#0f172a] text-white shadow-sm" : "text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e]"}`}>
                    <Icon size={12} /> {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <div className={`hidden lg:flex items-center rounded px-2 py-1 gap-1.5 w-44 transition-all ${searchFocused ? "bg-white border border-[#0f172a] shadow-sm" : "bg-[#f2f2f7] border border-transparent"}`}>
              <Search size={11} className={searchFocused ? "text-[#0f172a]" : "text-[#aeaeb2]"} />
              <input type="text" placeholder="Search cards..." className="bg-transparent text-[0.6875rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} />
              <kbd className="text-[0.4375rem] text-[#c8c8cc] bg-[#f2f2f7] px-1 py-px rounded border border-[#eeeef0]">/</kbd>
            </div>
            <button className="relative p-1.5 rounded hover:bg-[#f2f2f7] cursor-pointer transition-colors hidden md:flex">
              <Bell size={13} className="text-[#8e8e93]" />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#ff3b30] rounded-full" />
            </button>
            <button onClick={() => navigate("/auth")} className="hidden md:flex items-center gap-1 px-2 py-1 text-[0.6875rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] rounded cursor-pointer transition-colors">
              <LogIn size={11} /> Sign In
            </button>
            <div className="h-4 w-px bg-[#e8e8ec] hidden md:block" />
            <div className="relative hidden md:block">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} className={`flex items-center gap-1 px-1 py-0.5 rounded transition-colors cursor-pointer ${userMenuOpen ? "bg-[#f2f2f7]" : "hover:bg-[#f2f2f7]"}`}>
                <div className="w-6 h-6 bg-[#0f172a] rounded-full flex items-center justify-center"><User size={10} className="text-white" /></div>
                <ChevronDown size={10} className={`text-[#aeaeb2] transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-9 w-48 bg-white rounded border border-[#e8e8ec] py-1 z-50 shadow-lg shadow-black/5">
                    <div className="px-3 py-2 border-b border-[#f2f2f7]">
                      <p className="text-[0.6875rem] text-[#1c1c1e]">Demo Account</p>
                      <p className="text-[0.5625rem] text-[#aeaeb2]">demo@fracx.io</p>
                    </div>
                    {[
                      { label: "Portfolio", path: "/portfolio", icon: Wallet },
                      { label: "Redemptions", path: "/redeem", icon: Package },
                      { label: "Trust Center", path: "/trust", icon: Shield },
                    ].map((item) => (
                      <button key={item.path} onClick={() => { navigate(item.path); setUserMenuOpen(false); }} className="w-full text-left px-3 py-1.5 text-[0.6875rem] text-[#3a3a3c] hover:bg-[#f2f2f7] cursor-pointer flex items-center gap-2 transition-colors">
                        <item.icon size={11} className="text-[#aeaeb2]" /> {item.label}
                      </button>
                    ))}
                    <div className="border-t border-[#f2f2f7] my-0.5" />
                    <button onClick={() => { navigate("/auth"); setUserMenuOpen(false); }} className="w-full text-left px-3 py-1.5 text-[0.6875rem] text-[#ff3b30] hover:bg-[#fff5f5] cursor-pointer transition-colors">Sign Out</button>
                  </div>
                </>
              )}
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded hover:bg-[#f2f2f7] cursor-pointer -mr-1">
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#e8e8ec] px-3 py-2 space-y-0.5 bg-white">
            <div className="flex items-center bg-[#f2f2f7] rounded px-3 py-2 mb-1 gap-2">
              <Search size={14} className="text-[#aeaeb2]" />
              <input type="text" placeholder="Search cards..." className="bg-transparent text-[0.8125rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
            </div>
            {navItems.map((item) => { const Icon = item.icon; return (
              <button key={item.path} onClick={() => { navigate(item.path); setMobileMenuOpen(false); }} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded text-[0.8125rem] cursor-pointer transition-colors ${isActive(item.path) ? "bg-[#0f172a] text-white" : "text-[#636366] hover:bg-[#f2f2f7]"}`}>
                <Icon size={16} /> {item.label}
              </button>
            ); })}
            <div className="border-t border-[#f2f2f7] my-1 pt-1">
              <button onClick={() => { navigate("/auth"); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full px-3 py-2.5 rounded text-[0.8125rem] text-[#636366] cursor-pointer hover:bg-[#f2f2f7]">
                <LogIn size={16} /> Sign In
              </button>
            </div>
          </div>
        )}
      </header>

      <TickerStrip />
      <main className="flex-1"><Outlet /></main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#e8e8ec] z-40 px-1 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around h-14">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-lg cursor-pointer transition-colors ${active ? "text-[#0f172a]" : "text-[#aeaeb2]"}`}>
                <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
                <span className={`text-[0.5625rem] ${active ? "text-[#0f172a]" : "text-[#aeaeb2]"}`}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <footer className="bg-white border-t border-[#e8e8ec] py-3 px-3 sm:px-4 lg:px-6 mb-14 md:mb-0">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1"><Layers size={9} className="text-[#aeaeb2]" /><span className="text-[0.5625rem] text-[#aeaeb2]">FracX</span></div>
            <span className="text-[0.5625rem] text-[#c8c8cc]">|</span>
            <span className="text-[0.5625rem] text-[#c8c8cc]">Simulated data. Not financial advice.</span>
          </div>
          <div className="flex gap-3 text-[0.5625rem] text-[#aeaeb2]">
            <button onClick={() => navigate("/trust")} className="hover:text-[#636366] cursor-pointer transition-colors">How It Works</button>
            <span className="cursor-pointer hover:text-[#636366]">Terms</span>
            <span className="cursor-pointer hover:text-[#636366]">Privacy</span>
            <span className="text-[#c8c8cc]">&copy; 2026</span>
          </div>
        </div>
      </footer>

      {/* Floating Device Toggle */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-0.5 bg-[#0f172a] rounded-full p-0.5 shadow-lg shadow-black/20">
        <button
          onClick={() => setViewMode("desktop")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[0.6875rem] cursor-pointer transition-all ${viewMode === "desktop" ? "bg-white text-[#0f172a] shadow-sm" : "text-white/60 hover:text-white"}`}
        >
          <Monitor size={14} />
          <span className="hidden sm:inline">Desktop</span>
        </button>
        <button
          onClick={() => setViewMode("mobile")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[0.6875rem] cursor-pointer transition-all ${viewMode === "mobile" ? "bg-white text-[#0f172a] shadow-sm" : "text-white/60 hover:text-white"}`}
        >
          <Smartphone size={14} />
          <span className="hidden sm:inline">Mobile</span>
        </button>
      </div>
    </div>
  );
}