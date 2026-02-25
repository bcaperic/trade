import { Outlet, useNavigate, useLocation } from "react-router";
import { useViewMode, ViewMode } from "./ViewModeContext";
import { WireframeBox, WireframeButton } from "./WireframeBox";
import { ASSETS, formatCurrency } from "./mockData";
import {
  Search,
  User,
  ChevronDown,
  BarChart3,
  PlusCircle,
  Wallet,
  Shield,
  LogIn,
  Menu,
  X,
  Activity,
  Bell,
  Zap,
} from "lucide-react";
import { useState } from "react";

const MODE_LABELS: Record<ViewMode, string> = {
  wireframe: "01 Wireframe",
  ui: "02 UI",
  prototype: "03 Prototype",
};

function TickerStrip() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#fafbfc] border-b border-[#eeeef0] px-4 lg:px-6 overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex items-center gap-0 h-7">
        <span className="text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider mr-3 flex-shrink-0 flex items-center gap-1">
          <Zap size={8} /> Live
        </span>
        <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
          {ASSETS.map((a, i) => (
            <button
              key={a.id}
              onClick={() => navigate(`/asset/${a.id}`)}
              className="flex items-center gap-1.5 px-3 py-0.5 flex-shrink-0 hover:bg-[#f2f2f7] cursor-pointer transition-colors group"
            >
              <span className="text-[0.625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] group-hover:text-[#1c1c1e] transition-colors">{a.ticker}</span>
              <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(a.price)}</span>
              <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums ${a.change24h > 0 ? "text-[#34c759]" : a.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                {a.change24h > 0 ? "+" : ""}{a.change24h.toFixed(2)}%
              </span>
              {i < ASSETS.length - 1 && <span className="text-[#e8e8ec] ml-1.5">|</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Layout() {
  const { mode, setMode, isWireframe } = useViewMode();
  const navigate = useNavigate();
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = [
    { path: "/explore", label: "Markets", icon: BarChart3 },
    { path: "/sell", label: "List Asset", icon: PlusCircle },
    { path: "/portfolio", label: "Portfolio", icon: Wallet },
    { path: "/trust", label: "Trust", icon: Shield },
  ];

  const isActive = (path: string) =>
    location.pathname === path ||
    (path === "/explore" && location.pathname.startsWith("/asset")) ||
    (path === "/explore" && location.pathname.startsWith("/buy"));

  if (isWireframe) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-[Inter,sans-serif]">
        <ModeSwitcher mode={mode} setMode={setMode} />
        <div className="border-b border-dashed border-[#c8c8cc] px-6 py-3">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <WireframeBox label="FracTrade" className="w-28 h-7 !p-0.5" dashed={false} />
              <div className="flex gap-2">
                {navItems.map((item) => (
                  <WireframeButton key={item.path} primary={isActive(item.path)} onClick={() => navigate(item.path)}>
                    {item.label}
                  </WireframeButton>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <WireframeBox label="Search" className="w-36 h-7 !p-0.5" />
              <WireframeButton onClick={() => navigate("/auth")}>Sign In</WireframeButton>
              <WireframeBox label="•" className="w-7 h-7 rounded-full !p-0" dashed={false} />
            </div>
          </div>
        </div>
        <div className="bg-[#fafafa] border-b border-dashed border-[#e5e5ea] px-6 py-1">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <span className="text-[#aeaeb2] text-[0.625rem] uppercase tracking-[0.15em] font-[Inter,sans-serif]">
              Screen: {location.pathname === "/" ? "Landing" : location.pathname.slice(1).split("/")[0]}
            </span>
            <WireframeBox label="Ticker Strip: GOLD $65K +2.34% | PP5711 $142K ..." className="h-5 !p-0.5 flex-shrink" dashed={false} />
          </div>
        </div>
        <div className="flex-1"><Outlet /></div>
        <div className="border-t border-dashed border-[#c8c8cc] px-6 py-4">
          <div className="max-w-[1440px] mx-auto">
            <WireframeBox label="Footer — FracTrade Demo · Trust & Safety · KYC · Terms · Privacy" className="h-8" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col font-[Inter,sans-serif]">
      <ModeSwitcher mode={mode} setMode={setMode} />
      <header className="bg-white border-b border-[#e8e8ec] sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 h-11 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button onClick={() => navigate("/")} className="flex items-center gap-1.5 cursor-pointer group">
              <div className="w-5 h-5 bg-[#0f172a] rounded flex items-center justify-center group-hover:bg-[#1e293b] transition-colors">
                <Activity size={11} className="text-white" />
              </div>
              <span className="text-[#0f172a] text-[0.8125rem] tracking-tight">FracTrade</span>
            </button>
            <div className="h-4 w-px bg-[#e8e8ec] hidden md:block" />
            <nav className="hidden md:flex items-center gap-px">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[0.75rem] transition-all cursor-pointer ${
                      isActive(item.path)
                        ? "bg-[#0f172a] text-white shadow-sm"
                        : "text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e]"
                    }`}
                  >
                    <Icon size={12} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Search */}
            <div className={`hidden lg:flex items-center rounded px-2 py-1 gap-1.5 w-48 transition-all ${searchFocused ? "bg-white border border-[#0f172a] shadow-sm" : "bg-[#f2f2f7] border border-transparent"}`}>
              <Search size={12} className={searchFocused ? "text-[#0f172a]" : "text-[#aeaeb2]"} />
              <input
                type="text"
                placeholder="Search markets..."
                className="bg-transparent text-[0.75rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              <kbd className="text-[0.5rem] text-[#c8c8cc] bg-[#f2f2f7] px-1 py-px rounded border border-[#e8e8ec]">/</kbd>
            </div>

            {/* Notifications */}
            <button className="relative p-1.5 rounded hover:bg-[#f2f2f7] cursor-pointer transition-colors hidden md:flex">
              <Bell size={14} className="text-[#8e8e93]" />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#ff3b30] rounded-full" />
            </button>

            <button onClick={() => navigate("/auth")} className="hidden md:flex items-center gap-1 px-2 py-1 text-[0.75rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] rounded cursor-pointer transition-colors">
              <LogIn size={12} /> Sign In
            </button>

            <div className="h-4 w-px bg-[#e8e8ec] hidden md:block" />

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-1 px-1 py-0.5 rounded transition-colors cursor-pointer ${userMenuOpen ? "bg-[#f2f2f7]" : "hover:bg-[#f2f2f7]"}`}
              >
                <div className="w-6 h-6 bg-[#0f172a] rounded-full flex items-center justify-center">
                  <User size={10} className="text-white" />
                </div>
                <ChevronDown size={10} className={`text-[#aeaeb2] transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-9 w-48 bg-white rounded border border-[#e8e8ec] py-1 z-50 shadow-lg shadow-black/5">
                    <div className="px-3 py-2 border-b border-[#f2f2f7]">
                      <p className="text-[0.75rem] text-[#1c1c1e]">Demo Account</p>
                      <p className="text-[0.625rem] text-[#aeaeb2]">demo@fractrade.io</p>
                    </div>
                    {[
                      { label: "Portfolio", path: "/portfolio", icon: Wallet },
                      { label: "KYC Status", path: "/kyc", icon: Shield },
                      { label: "Trust Center", path: "/trust", icon: Shield },
                    ].map((item) => (
                      <button key={item.path} onClick={() => { navigate(item.path); setUserMenuOpen(false); }} className="w-full text-left px-3 py-1.5 text-[0.75rem] text-[#3a3a3c] hover:bg-[#f2f2f7] cursor-pointer flex items-center gap-2 transition-colors">
                        <item.icon size={12} className="text-[#aeaeb2]" />
                        {item.label}
                      </button>
                    ))}
                    <div className="border-t border-[#f2f2f7] my-0.5" />
                    <button onClick={() => { navigate("/auth"); setUserMenuOpen(false); }} className="w-full text-left px-3 py-1.5 text-[0.75rem] text-[#ff3b30] hover:bg-[#fff5f5] cursor-pointer transition-colors">
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 rounded hover:bg-[#f2f2f7] cursor-pointer">
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#e8e8ec] px-3 py-2 space-y-0.5 bg-white">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 w-full px-3 py-2 rounded text-[0.75rem] cursor-pointer ${
                    isActive(item.path) ? "bg-[#0f172a] text-white" : "text-[#636366] hover:bg-[#f2f2f7]"
                  }`}
                >
                  <Icon size={14} /> {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Ticker Strip */}
      <TickerStrip />

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-white border-t border-[#e8e8ec] py-3 px-4 lg:px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Activity size={10} className="text-[#aeaeb2]" />
              <span className="text-[0.625rem] text-[#aeaeb2]">FracTrade Demo</span>
            </div>
            <span className="text-[0.625rem] text-[#c8c8cc]">|</span>
            <span className="text-[0.625rem] text-[#c8c8cc]">Prices are simulated. Not financial advice.</span>
          </div>
          <div className="flex gap-3 text-[0.625rem] text-[#aeaeb2]">
            <button onClick={() => navigate("/trust")} className="hover:text-[#636366] cursor-pointer transition-colors">Trust & Safety</button>
            <button onClick={() => navigate("/kyc")} className="hover:text-[#636366] cursor-pointer transition-colors">KYC</button>
            <span className="hover:text-[#636366] cursor-pointer">Terms</span>
            <span className="hover:text-[#636366] cursor-pointer">Privacy</span>
            <span className="text-[#c8c8cc]">&copy; 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ModeSwitcher({ mode, setMode }: { mode: ViewMode; setMode: (m: ViewMode) => void }) {
  return (
    <div className="bg-[#1c1c1e] text-white px-4 py-1 flex items-center justify-center gap-px text-[0.6875rem] font-[Inter,sans-serif]">
      <span className="text-[#48484a] mr-2 text-[0.625rem] uppercase tracking-wider">View</span>
      {(["wireframe", "ui", "prototype"] as ViewMode[]).map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`px-2.5 py-0.5 rounded cursor-pointer transition-all ${
            mode === m ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#636366] hover:text-[#aeaeb2]"
          }`}
        >
          {MODE_LABELS[m]}
        </button>
      ))}
    </div>
  );
}
