// MobileApp.tsx — Native-app-optimized pages for phone preview
import { useLocation, useNavigate } from "react-router";
import { CARDS, CATEGORIES, MARKET_STATS, INITIAL_HOLDINGS, TRADE_HISTORY, RECENT_TRADES, TRADING_FEE, formatCurrency, formatCompact } from "./mockData";
import {
  Search, ArrowRight, Shield, Package, TrendingUp, TrendingDown, BarChart3,
  Wallet, CheckCircle, Zap, ChevronRight, Filter, ArrowLeft, Lock, Clock,
  MapPin, CreditCard, Truck, Eye, AlertTriangle, Layers, Mail, User, Star,
  Home, X,
} from "lucide-react";
import { useState, useMemo } from "react";

function MiniSparkline({ data, positive, w = 44, h = 16 }: { data: number[]; positive: boolean; w?: number; h?: number }) {
  const min = Math.min(...data); const max = Math.max(...data); const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h}><polyline fill="none" stroke={positive ? "#34c759" : "#ff3b30"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={pts} /></svg>;
}

// ─── Mobile Home ─────────────────────────────────────
function MobileHome() {
  const navigate = useNavigate();
  const trending = [...CARDS].sort((a, b) => b.volume24h - a.volume24h);
  const hot = trending.slice(0, 5);
  const rest = trending.slice(5);

  return (
    <div className="pb-4">
      {/* Hero — compact */}
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-[1.25rem] text-[#1c1c1e] tracking-tight leading-tight">
          Own Fractions.<br />
          <span className="text-[#8e8e93]">Redeem the Real Thing.</span>
        </h1>
        <p className="text-[0.6875rem] text-[#aeaeb2] mt-1.5 leading-relaxed">
          Trade fractional shares of authenticated graded collectibles.
        </p>
        <button onClick={() => navigate("/markets")} className="mt-3 bg-[#0f172a] text-white px-4 py-2.5 rounded-lg text-[0.75rem] flex items-center gap-1.5 cursor-pointer active:scale-[0.98] transition-transform w-full justify-center">
          Explore Markets <ArrowRight size={14} />
        </button>
      </div>

      {/* Quick Stats */}
      <div className="flex gap-0 mx-4 bg-white rounded-lg border border-[#e8e8ec] overflow-hidden mb-4">
        {[
          { label: "Volume", value: formatCompact(MARKET_STATS.totalVolume24h) },
          { label: "Listed", value: `${MARKET_STATS.totalCards}` },
          { label: "Traders", value: `${MARKET_STATS.activeTraders.toLocaleString()}` },
        ].map((s, i) => (
          <div key={i} className={`flex-1 py-2 px-2.5 text-center ${i < 2 ? "border-r border-[#f2f2f7]" : ""}`}>
            <p className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider">{s.label}</p>
            <p className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Hot Cards — horizontal scroll */}
      <div className="mb-4">
        <div className="flex items-center justify-between px-4 mb-2">
          <span className="text-[0.75rem] text-[#1c1c1e]">Hot Right Now</span>
          <button onClick={() => navigate("/markets")} className="text-[0.625rem] text-[#636366] flex items-center gap-0.5 cursor-pointer">
            See all <ChevronRight size={10} />
          </button>
        </div>
        <div className="flex gap-2.5 px-4 overflow-x-auto pb-1 scrollbar-none">
          {hot.map((card) => (
            <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="flex-shrink-0 w-[140px] bg-white rounded-lg border border-[#e8e8ec] overflow-hidden text-left cursor-pointer active:scale-[0.98] transition-transform">
              <div className="relative aspect-[4/3] bg-[#f2f2f7]">
                <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                <div className="absolute top-1.5 left-1.5 bg-black/60 backdrop-blur-sm text-white px-1.5 py-px rounded text-[0.5rem] font-[JetBrains_Mono,monospace]">{card.grade}</div>
              </div>
              <div className="p-2">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                  <span className={`text-[0.5rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                    {card.change24h >= 0 ? "+" : ""}{card.change24h.toFixed(1)}%
                  </span>
                </div>
                <p className="text-[0.5rem] text-[#aeaeb2] truncate">{card.player}</p>
                <p className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums mt-1">{formatCurrency(card.price)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Trending List — compact rows */}
      <div className="px-4">
        <span className="text-[0.75rem] text-[#1c1c1e] mb-2 block">Trending</span>
        <div className="bg-white rounded-lg border border-[#e8e8ec] divide-y divide-[#f5f5f7]">
          {rest.slice(0, 8).map((card, idx) => (
            <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="w-full flex items-center gap-3 px-3 py-2.5 text-left cursor-pointer active:bg-[#fafbfc] transition-colors">
              <span className="text-[0.5rem] text-[#c8c8cc] w-3 font-[JetBrains_Mono,monospace]">{idx + 1}</span>
              <div className="w-9 h-9 rounded-lg bg-[#f2f2f7] overflow-hidden flex-shrink-0">
                <img src={card.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                  {card.verified && <CheckCircle size={8} className="text-[#34c759]" />}
                </div>
                <p className="text-[0.5rem] text-[#aeaeb2] truncate">{card.player} · {card.grade}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</p>
                <p className={`text-[0.5rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                  {card.change24h >= 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                </p>
              </div>
              <MiniSparkline data={card.sparkline} positive={card.change24h >= 0} w={36} h={14} />
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mx-4 mt-4 bg-[#0f172a] rounded-lg p-4">
        <p className="text-white text-[0.75rem] mb-1">Collect 100/100 to redeem</p>
        <p className="text-[#636366] text-[0.5625rem] mb-3">Get the real card shipped from the vault.</p>
        <div className="flex gap-2">
          <button onClick={() => navigate("/markets")} className="flex-1 bg-white text-[#0f172a] py-2 rounded-lg text-[0.6875rem] cursor-pointer active:bg-[#f2f2f7]">Browse</button>
          <button onClick={() => navigate("/trust")} className="flex-1 border border-white/20 text-white/80 py-2 rounded-lg text-[0.6875rem] cursor-pointer active:bg-white/10">How It Works</button>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Markets ──────────────────────────────────
function MobileMarkets() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return CARDS.filter((c) => {
      const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.ticker.toLowerCase().includes(search.toLowerCase()) || c.player.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || c.category === category;
      return matchSearch && matchCat;
    }).sort((a, b) => b.volume24h - a.volume24h);
  }, [search, category]);

  return (
    <div className="pb-4">
      {/* Search */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center bg-[#eeeef0] rounded-lg px-3 py-2 gap-2">
          <Search size={14} className="text-[#aeaeb2]" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search cards..." className="bg-transparent text-[0.75rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
          {search && <button onClick={() => setSearch("")} className="text-[#aeaeb2] cursor-pointer"><X size={14} /></button>}
        </div>
      </div>

      {/* Category pills */}
      <div className="flex gap-1.5 px-4 pb-3 overflow-x-auto scrollbar-none">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-3 py-1.5 rounded-full text-[0.6875rem] flex-shrink-0 cursor-pointer transition-all ${category === c ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#636366] active:bg-[#eeeef0]"}`}>{c}</button>
        ))}
      </div>

      {/* Stats bar */}
      <div className="flex items-center gap-3 px-4 pb-3">
        <span className="text-[0.5625rem] text-[#aeaeb2]">{filtered.length} cards</span>
        <span className="text-[0.5rem] text-[#c8c8cc]">·</span>
        <span className="text-[0.5rem] text-[#34c759] flex items-center gap-0.5"><TrendingUp size={8} /> {MARKET_STATS.topGainer} +{MARKET_STATS.topGainerPct}%</span>
      </div>

      {/* Card list */}
      <div className="px-4">
        <div className="bg-white rounded-lg border border-[#e8e8ec] divide-y divide-[#f5f5f7]">
          {filtered.map((card) => (
            <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="w-full flex items-center gap-3 px-3 py-3 text-left cursor-pointer active:bg-[#fafbfc] transition-colors">
              <div className="w-11 h-14 rounded-lg bg-[#f2f2f7] overflow-hidden flex-shrink-0 shadow-sm">
                <img src={card.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                  <span className={`text-[0.375rem] px-1 py-px rounded ${card.category === "Sports" ? "bg-blue-50 text-blue-600" : "bg-yellow-50 text-yellow-700"}`}>{card.category}</span>
                  {card.verified && <CheckCircle size={8} className="text-[#34c759]" />}
                </div>
                <p className="text-[0.5625rem] text-[#3a3a3c] truncate">{card.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[0.4375rem] text-[#aeaeb2]">{card.grade}</span>
                  <span className="text-[0.4375rem] text-[#c8c8cc]">·</span>
                  <span className="text-[0.4375rem] text-[#aeaeb2]">Vol {formatCompact(card.volume24h)}</span>
                  <span className="text-[0.4375rem] text-[#c8c8cc]">·</span>
                  <span className="text-[0.4375rem] text-[#aeaeb2]">{card.availableShares}/100</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0 flex flex-col items-end gap-1">
                <p className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</p>
                <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums px-1.5 py-0.5 rounded-full ${card.change24h >= 0 ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>
                  {card.change24h >= 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Trading (Product Detail) ─────────────────
function MobileTrading({ cardId }: { cardId: string }) {
  const navigate = useNavigate();
  const card = CARDS.find((c) => c.id === cardId) || CARDS[0];
  const [tab, setTab] = useState<"buy" | "sell">("buy");
  const [shares, setShares] = useState(5);
  const [showTrade, setShowTrade] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const subtotal = shares * card.price;
  const fee = subtotal * TRADING_FEE;
  const total = subtotal + fee;

  const chartData = card.sparkline.map((y, i) => ({ x: (i / (card.sparkline.length - 1)) * 100, y }));
  const chartMin = Math.min(...chartData.map((p) => p.y));
  const chartMax = Math.max(...chartData.map((p) => p.y));
  const chartRange = chartMax - chartMin || 1;

  const handleOrder = () => {
    setShowConfirm(false);
    setOrderDone(true);
    setTimeout(() => { setOrderDone(false); setShowTrade(false); navigate("/portfolio"); }, 1500);
  };

  return (
    <div className="pb-4 relative">
      {/* Toast */}
      {orderDone && (
        <div className="absolute top-2 left-4 right-4 z-50 bg-[#34c759] text-white px-3 py-2 rounded-lg flex items-center gap-2 text-[0.6875rem] shadow-lg">
          <CheckCircle size={14} /> Order filled — {shares} shares
        </div>
      )}

      {/* Back */}
      <button onClick={() => navigate("/markets")} className="flex items-center gap-1 text-[0.6875rem] text-[#aeaeb2] px-4 pt-2 pb-1 cursor-pointer">
        <ArrowLeft size={14} /> Back
      </button>

      {/* Card Image — full width, proper display */}
      <div className="relative mx-4 rounded-xl overflow-hidden bg-[#f2f2f7] mb-2">
        <div className="aspect-[4/3]">
          <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
        </div>
        {/* Overlays */}
        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[0.625rem] font-[JetBrains_Mono,monospace]">{card.grade}</div>
        {card.verified && (
          <div className="absolute top-2.5 right-2.5 bg-[#34c759]/90 backdrop-blur-sm text-white px-1.5 py-0.5 rounded-lg text-[0.5rem] flex items-center gap-0.5">
            <CheckCircle size={8} /> Verified
          </div>
        )}
        <div className={`absolute bottom-2.5 left-2.5 px-1.5 py-0.5 rounded-lg text-[0.5rem] backdrop-blur-sm ${card.category === "Sports" ? "bg-blue-500/80 text-white" : "bg-yellow-500/80 text-white"}`}>
          {card.category}{card.sport ? ` · ${card.sport}` : ""}
        </div>
      </div>

      {/* Card Info */}
      <div className="px-4 mb-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[1rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
              <span className="text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded font-[JetBrains_Mono,monospace]">{card.year}</span>
            </div>
            <p className="text-[0.6875rem] text-[#3a3a3c] leading-snug">{card.name}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-[1.375rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums tracking-tight">{formatCurrency(card.price)}</p>
            <p className={`text-[0.75rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
              {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
            </p>
          </div>
        </div>
        <p className="text-[0.5625rem] text-[#aeaeb2]">{card.player} · {card.grader} · Cert #{card.certNumber}</p>
      </div>

      {/* Mini Chart */}
      <div className="mx-4 bg-white rounded-lg border border-[#e8e8ec] p-3 mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[0.5rem] text-[#aeaeb2]">7D Price</span>
          <div className="flex gap-3 text-[0.4375rem] text-[#aeaeb2]">
            <span>H: {formatCurrency(card.high24h)}</span>
            <span>L: {formatCurrency(card.low24h)}</span>
          </div>
        </div>
        <svg viewBox="0 0 100 30" className="w-full h-20" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`mg-${card.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={card.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0.12" />
              <stop offset="100%" stopColor={card.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M ${chartData.map((p) => `${p.x},${28 - ((p.y - chartMin) / chartRange) * 26}`).join(" L ")} L 100,30 L 0,30 Z`} fill={`url(#mg-${card.id})`} />
          <polyline fill="none" stroke={card.change24h >= 0 ? "#34c759" : "#ff3b30"} strokeWidth="0.5" strokeLinecap="round" points={chartData.map((p) => `${p.x},${28 - ((p.y - chartMin) / chartRange) * 26}`).join(" ")} />
        </svg>
      </div>

      {/* Stats */}
      <div className="mx-4 grid grid-cols-3 gap-2 mb-3">
        {[
          { label: "Card Value", value: formatCurrency(card.price * 100) },
          { label: "24h Volume", value: formatCompact(card.volume24h) },
          { label: "Available", value: `${card.availableShares}/100` },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-lg border border-[#e8e8ec] py-2 px-2.5 text-center">
            <p className="text-[0.375rem] text-[#aeaeb2] uppercase tracking-wider mb-0.5">{s.label}</p>
            <p className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Ownership progress */}
      <div className="mx-4 bg-white rounded-lg border border-[#e8e8ec] p-3 mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider">Ownership</span>
          <span className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{100 - card.availableShares}/100</span>
        </div>
        <div className="w-full h-2 bg-[#eeeef0] rounded-full overflow-hidden">
          <div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${100 - card.availableShares}%` }} />
        </div>
      </div>

      {/* Card Details */}
      <div className="mx-4 bg-white rounded-lg border border-[#e8e8ec] p-3 mb-3">
        <span className="text-[0.625rem] text-[#1c1c1e] mb-2 block">Details</span>
        <div className="space-y-1.5">
          {[
            { l: "Set", v: card.set },
            { l: "Grader", v: card.grader },
            { l: "Cert #", v: card.certNumber },
            { l: "Vault", v: card.vaultLocation.split(",")[0] },
          ].map((r) => (
            <div key={r.l} className="flex justify-between text-[0.5625rem]">
              <span className="text-[#aeaeb2]">{r.l}</span>
              <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Trades */}
      <div className="mx-4 bg-white rounded-lg border border-[#e8e8ec] p-3 mb-3">
        <span className="text-[0.625rem] text-[#1c1c1e] mb-2 block">Recent Trades</span>
        {RECENT_TRADES.slice(0, 5).map((t, i) => (
          <div key={i} className="flex justify-between text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums py-0.5">
            <span className={t.side === "buy" ? "text-[#34c759]" : "text-[#ff3b30]"}>${t.price.toFixed(2)}</span>
            <span className="text-[#1c1c1e]">{t.size} shares</span>
            <span className="text-[#aeaeb2]">{t.time}</span>
          </div>
        ))}
      </div>

      {/* Sticky Buy/Sell bar */}
      <div className="sticky bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-[#e8e8ec] px-4 py-2 z-30">
        <div className="flex gap-2">
          <button onClick={() => { setTab("buy"); setShowTrade(true); }} className="flex-1 bg-[#34c759] text-white py-2.5 rounded-lg text-[0.75rem] cursor-pointer active:bg-[#2db84e] flex items-center justify-center gap-1.5">
            <Zap size={12} /> Buy
          </button>
          <button onClick={() => { setTab("sell"); setShowTrade(true); }} className="flex-1 bg-[#ff3b30] text-white py-2.5 rounded-lg text-[0.75rem] cursor-pointer active:bg-[#e5352b] flex items-center justify-center gap-1.5">
            Sell
          </button>
        </div>
      </div>

      {/* Trade Bottom Sheet — contained within phone frame via transform context */}
      {showTrade && (
        <div className="fixed inset-0 z-[220] flex items-end" onClick={() => setShowTrade(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative w-full bg-white rounded-t-2xl p-4 pb-6 max-h-[70%] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Handle bar */}
            <div className="w-10 h-1 bg-[#d4d4d8] rounded-full mx-auto mb-3" />

            <div className="flex items-center justify-between mb-3">
              <span className="text-[0.875rem] text-[#1c1c1e]">{tab === "buy" ? "Buy" : "Sell"} {card.ticker}</span>
              <button onClick={() => setShowTrade(false)} className="p-1 rounded-full bg-[#f2f2f7] cursor-pointer"><X size={14} className="text-[#636366]" /></button>
            </div>

            {/* Buy/Sell toggle */}
            <div className="flex gap-px bg-[#eeeef0] rounded-lg p-0.5 mb-4">
              <button onClick={() => setTab("buy")} className={`flex-1 py-2 rounded-lg text-[0.75rem] cursor-pointer transition-all ${tab === "buy" ? "bg-[#34c759] text-white" : "text-[#8e8e93]"}`}>Buy</button>
              <button onClick={() => setTab("sell")} className={`flex-1 py-2 rounded-lg text-[0.75rem] cursor-pointer transition-all ${tab === "sell" ? "bg-[#ff3b30] text-white" : "text-[#8e8e93]"}`}>Sell</button>
            </div>

            {/* Shares input */}
            <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Shares (max {card.availableShares})</label>
            <input type="number" min={1} max={card.availableShares} value={shares} onChange={(e) => setShares(Math.min(card.availableShares, Math.max(1, Number(e.target.value))))} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded-lg px-3 py-3 text-[1.125rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a] text-center mb-2" />

            {/* Quick amounts */}
            <div className="flex gap-1.5 mb-4">
              {[1, 5, 10, 25].map((n) => (
                <button key={n} onClick={() => setShares(Math.min(n, card.availableShares))} className={`flex-1 py-2 rounded-lg text-[0.6875rem] cursor-pointer transition-all ${shares === n ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#636366] active:bg-[#eeeef0]"}`}>{n}</button>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-[#fafbfc] rounded-lg p-3 space-y-1.5 mb-4">
              <div className="flex justify-between text-[0.625rem]">
                <span className="text-[#aeaeb2]">{shares} × {formatCurrency(card.price)}</span>
                <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[0.625rem]">
                <span className="text-[#aeaeb2]">Fee (0.5%)</span>
                <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(fee)}</span>
              </div>
              <div className="border-t border-[#eeeef0] pt-1.5 flex justify-between">
                <span className="text-[0.75rem] text-[#1c1c1e]">Total</span>
                <span className="text-[0.8125rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            <button onClick={() => { setShowTrade(false); setShowConfirm(true); }} className={`w-full py-3 rounded-lg text-[0.8125rem] text-white cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform ${tab === "buy" ? "bg-[#34c759]" : "bg-[#ff3b30]"}`}>
              <Zap size={14} /> {tab === "buy" ? "Buy" : "Sell"} — {formatCurrency(total)}
            </button>
          </div>
        </div>
      )}

      {/* Confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[230] flex items-center justify-center p-6" onClick={() => setShowConfirm(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative bg-white rounded-2xl p-4 w-full max-w-[340px]" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[0.875rem] text-[#1c1c1e] mb-3">Confirm {tab === "buy" ? "Buy" : "Sell"}</h3>
            <div className="bg-[#fafbfc] rounded-lg p-3 space-y-1.5 mb-4">
              {[
                { l: "Card", v: card.ticker },
                { l: "Shares", v: `${shares}` },
                { l: "Price/Share", v: formatCurrency(card.price) },
                { l: "Fee", v: formatCurrency(fee) },
                { l: "Total", v: formatCurrency(total) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(false)} className="flex-1 border border-[#d4d4d8] text-[#636366] py-2.5 rounded-lg text-[0.75rem] cursor-pointer">Cancel</button>
              <button onClick={handleOrder} className={`flex-1 py-2.5 rounded-lg text-[0.75rem] text-white cursor-pointer ${tab === "buy" ? "bg-[#34c759]" : "bg-[#ff3b30]"}`}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Mobile Portfolio ────────────────────────────────
function MobilePortfolio() {
  const navigate = useNavigate();
  const holdings = INITIAL_HOLDINGS;
  const totalEquity = holdings.reduce((s, h) => s + h.markPrice * h.sharesOwned, 0);
  const totalCost = holdings.reduce((s, h) => s + h.avgEntry * h.sharesOwned, 0);
  const totalPnl = totalEquity - totalCost;
  const totalPnlPct = ((totalPnl / totalCost) * 100).toFixed(2);
  const redeemable = holdings.filter((h) => h.sharesOwned >= 100);

  return (
    <div className="pb-4">
      {/* Balance card */}
      <div className="mx-4 mt-3 bg-[#0f172a] rounded-xl p-4 mb-4">
        <p className="text-[0.5rem] text-[#636366] uppercase tracking-wider mb-0.5">Total Equity</p>
        <p className="text-[1.5rem] text-white font-[JetBrains_Mono,monospace] tabular-nums tracking-tight">{formatCurrency(totalEquity)}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${totalPnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
            {totalPnl >= 0 ? "+" : ""}{formatCurrency(totalPnl)} ({totalPnlPct}%)
          </span>
          <span className="text-[0.5rem] text-[#636366]">all time</span>
        </div>
        <div className="flex gap-3 mt-3 pt-3 border-t border-white/10">
          <div>
            <p className="text-[0.375rem] text-[#636366] uppercase">Cash</p>
            <p className="text-[0.6875rem] text-white font-[JetBrains_Mono,monospace] tabular-nums">$8,420.00</p>
          </div>
          <div>
            <p className="text-[0.375rem] text-[#636366] uppercase">Cards</p>
            <p className="text-[0.6875rem] text-white font-[JetBrains_Mono,monospace] tabular-nums">{holdings.length}</p>
          </div>
          <div>
            <p className="text-[0.375rem] text-[#636366] uppercase">Redeemable</p>
            <p className="text-[0.6875rem] text-[#34c759] font-[JetBrains_Mono,monospace] tabular-nums">{redeemable.length}</p>
          </div>
        </div>
      </div>

      {/* Redeemable alert */}
      {redeemable.length > 0 && (
        <div className="mx-4 mb-3">
          {redeemable.map((h) => {
            const card = CARDS.find((c) => c.id === h.cardId)!;
            return (
              <button key={h.cardId} onClick={() => navigate(`/redeem/${card.id}`)} className="w-full flex items-center gap-3 bg-[#34c759]/5 border border-[#34c759]/20 rounded-xl p-3 mb-1.5 text-left cursor-pointer active:bg-[#34c759]/10">
                <div className="w-9 h-9 rounded-lg bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-[#34c759]" />
                    <span className="text-[0.625rem] text-[#34c759]">Ready to Redeem</span>
                  </div>
                  <span className="text-[0.5625rem] text-[#3a3a3c]">{card.ticker} · {card.player}</span>
                </div>
                <ChevronRight size={14} className="text-[#34c759]" />
              </button>
            );
          })}
        </div>
      )}

      {/* Holdings list */}
      <div className="px-4">
        <span className="text-[0.75rem] text-[#1c1c1e] mb-2 block">Holdings</span>
        <div className="bg-white rounded-lg border border-[#e8e8ec] divide-y divide-[#f5f5f7]">
          {holdings.map((h) => {
            const card = CARDS.find((c) => c.id === h.cardId)!;
            const value = h.markPrice * h.sharesOwned;
            const pnl = (h.markPrice - h.avgEntry) * h.sharesOwned;
            const pnlPct = ((h.markPrice - h.avgEntry) / h.avgEntry * 100).toFixed(2);
            return (
              <button key={h.cardId} onClick={() => navigate(`/card/${card.id}`)} className="w-full flex items-center gap-3 px-3 py-3 text-left cursor-pointer active:bg-[#fafbfc]">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] overflow-hidden flex-shrink-0">
                  <img src={card.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                    <span className="text-[0.4375rem] text-[#aeaeb2] font-[JetBrains_Mono,monospace]">{h.sharesOwned}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#eeeef0] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${h.sharesOwned >= 100 ? "bg-[#34c759]" : "bg-[#0f172a]"}`} style={{ width: `${h.sharesOwned}%` }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(value)}</p>
                  <p className={`text-[0.5rem] font-[JetBrains_Mono,monospace] tabular-nums ${pnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                    {pnl >= 0 ? "+" : ""}{formatCurrency(pnl)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-4 mt-4">
        <span className="text-[0.75rem] text-[#1c1c1e] mb-2 block">Recent Orders</span>
        <div className="bg-white rounded-lg border border-[#e8e8ec] divide-y divide-[#f5f5f7]">
          {TRADE_HISTORY.slice(0, 4).map((tx) => {
            const card = CARDS.find((c) => c.id === tx.cardId)!;
            return (
              <div key={tx.id} className="flex items-center justify-between px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className={`text-[0.4375rem] px-1.5 py-0.5 rounded ${tx.side === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>{tx.side.toUpperCase()}</span>
                  <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                  <span className="text-[0.5rem] text-[#aeaeb2]">{tx.shares}sh</span>
                </div>
                <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.total)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Redeem ───────────────────────────────────
function MobileRedeem({ cardId }: { cardId?: string }) {
  const navigate = useNavigate();
  const redeemableHoldings = INITIAL_HOLDINGS.filter((h) => h.sharesOwned >= 100);
  const card = cardId ? CARDS.find((c) => c.id === cardId) : null;
  const [step, setStep] = useState(0);

  if (!card) {
    return (
      <div className="pb-4 px-4 pt-3">
        <h1 className="text-[0.875rem] text-[#1c1c1e] mb-1">Redeem</h1>
        <p className="text-[0.5625rem] text-[#aeaeb2] mb-3">Own 100/100 shares to redeem the physical card.</p>
        {redeemableHoldings.length === 0 ? (
          <div className="bg-white border border-dashed border-[#d4d4d8] rounded-xl p-6 text-center">
            <Package size={24} className="text-[#d4d4d8] mx-auto mb-2" />
            <p className="text-[0.6875rem] text-[#636366] mb-1">No redeemable cards</p>
            <p className="text-[0.5rem] text-[#aeaeb2] mb-3">Collect 100/100 shares first.</p>
            <button onClick={() => navigate("/markets")} className="bg-[#0f172a] text-white px-4 py-2 rounded-lg text-[0.625rem] cursor-pointer">Browse Markets</button>
          </div>
        ) : (
          <div className="space-y-2">
            {redeemableHoldings.map((h) => {
              const c = CARDS.find((x) => x.id === h.cardId)!;
              return (
                <button key={h.cardId} onClick={() => navigate(`/redeem/${c.id}`)} className="w-full flex items-center gap-3 bg-white border border-[#e8e8ec] rounded-xl p-3 text-left cursor-pointer active:bg-[#fafbfc]">
                  <div className="w-11 h-14 rounded-lg bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={c.image} alt="" className="w-full h-full object-cover" /></div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{c.ticker}</span>
                    <p className="text-[0.5rem] text-[#aeaeb2]">{c.name}</p>
                    <span className="text-[0.4375rem] text-[#34c759] bg-[#34c759]/8 px-1 py-px rounded inline-flex items-center gap-0.5 mt-0.5"><CheckCircle size={6} /> 100/100</span>
                  </div>
                  <ChevronRight size={14} className="text-[#aeaeb2]" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const steps = ["Verify", "Address", "Pay", "Done"];

  return (
    <div className="pb-4 px-4 pt-3">
      <button onClick={() => navigate("/redeem")} className="flex items-center gap-1 text-[0.625rem] text-[#aeaeb2] mb-3 cursor-pointer"><ArrowLeft size={12} /> Back</button>

      {/* Progress */}
      <div className="flex items-center gap-1 mb-4">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1 gap-1">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.375rem] flex-shrink-0 ${i < step ? "bg-[#34c759] text-white" : i === step ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#c8c8cc]"}`}>
              {i < step ? "✓" : i + 1}
            </div>
            <span className={`text-[0.375rem] ${i <= step ? "text-[#1c1c1e]" : "text-[#c8c8cc]"}`}>{s}</span>
            {i < 3 && <div className={`flex-1 h-px ${i < step ? "bg-[#34c759]" : "bg-[#eeeef0]"}`} />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div>
          <div className="bg-white border border-[#e8e8ec] rounded-xl p-3 mb-3">
            <div className="flex items-center gap-3 pb-2 border-b border-[#f5f5f7] mb-2">
              <div className="w-12 h-16 rounded-lg bg-[#f2f2f7] overflow-hidden"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
              <div>
                <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] block">{card.ticker}</span>
                <p className="text-[0.5rem] text-[#aeaeb2]">{card.name}</p>
                <span className="text-[0.4375rem] text-[#34c759]">100/100 shares owned</span>
              </div>
            </div>
            <div className="space-y-1">
              {[{ l: "Grade", v: card.grade }, { l: "Grader", v: card.grader }, { l: "Cert", v: card.certNumber }, { l: "Value", v: formatCurrency(card.price * 100) }].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.5625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => setStep(1)} className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-[0.75rem] cursor-pointer active:bg-[#1e293b]">Continue</button>
        </div>
      )}

      {step === 1 && (
        <div>
          <div className="bg-white border border-[#e8e8ec] rounded-xl p-3 mb-3 space-y-2">
            <p className="text-[0.625rem] text-[#1c1c1e] flex items-center gap-1"><MapPin size={11} /> Shipping Address</p>
            {["Full Name", "Street", "City"].map((f) => (
              <input key={f} placeholder={f} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded-lg px-3 py-2.5 text-[0.6875rem] outline-none focus:border-[#0f172a]" />
            ))}
            <div className="flex gap-2">
              <input placeholder="State" className="flex-1 bg-[#f2f2f7] border border-[#e8e8ec] rounded-lg px-3 py-2.5 text-[0.6875rem] outline-none focus:border-[#0f172a]" />
              <input placeholder="ZIP" className="flex-1 bg-[#f2f2f7] border border-[#e8e8ec] rounded-lg px-3 py-2.5 text-[0.6875rem] outline-none focus:border-[#0f172a]" />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep(0)} className="flex-1 border border-[#d4d4d8] text-[#636366] py-3 rounded-xl text-[0.75rem] cursor-pointer">Back</button>
            <button onClick={() => setStep(2)} className="flex-1 bg-[#0f172a] text-white py-3 rounded-xl text-[0.75rem] cursor-pointer">Continue</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="bg-white border border-[#e8e8ec] rounded-xl p-3 mb-3">
            <p className="text-[0.625rem] text-[#1c1c1e] mb-2">Shipping Cost</p>
            <div className="space-y-1.5 text-[0.5625rem]">
              <div className="flex justify-between"><span className="text-[#aeaeb2]">FedEx Priority</span><span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">$45.00</span></div>
              <div className="flex justify-between"><span className="text-[#aeaeb2]">Insurance</span><span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">$125.00</span></div>
              <div className="border-t border-[#eeeef0] pt-1.5 flex justify-between text-[0.6875rem]"><span className="text-[#1c1c1e]">Total</span><span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">$170.00</span></div>
            </div>
          </div>
          <div className="bg-white border-2 border-[#0f172a] rounded-xl p-3 mb-3 flex items-center gap-2">
            <CreditCard size={14} className="text-[#1c1c1e]" />
            <div className="flex-1"><p className="text-[0.625rem] text-[#1c1c1e]">Visa •••• 4242</p></div>
            <div className="w-3 h-3 rounded-full border-2 border-[#0f172a] flex items-center justify-center"><div className="w-1.5 h-1.5 bg-[#0f172a] rounded-full" /></div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep(1)} className="flex-1 border border-[#d4d4d8] text-[#636366] py-3 rounded-xl text-[0.75rem] cursor-pointer">Back</button>
            <button onClick={() => setStep(3)} className="flex-1 bg-[#34c759] text-white py-3 rounded-xl text-[0.75rem] cursor-pointer flex items-center justify-center gap-1"><Package size={12} /> Pay & Redeem</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <div className="bg-white border border-[#e8e8ec] rounded-xl p-4 text-center mb-3">
            <div className="w-12 h-12 bg-[#34c759]/10 rounded-full flex items-center justify-center mx-auto mb-2"><CheckCircle size={24} className="text-[#34c759]" /></div>
            <h2 className="text-[0.875rem] text-[#1c1c1e] mb-0.5">Redemption Confirmed!</h2>
            <p className="text-[0.5625rem] text-[#aeaeb2]">{card.ticker} — {card.name}</p>
          </div>
          <div className="bg-white border border-[#e8e8ec] rounded-xl p-3 mb-3">
            <p className="text-[0.625rem] text-[#1c1c1e] mb-2">Shipping Status</p>
            {[
              { label: "Confirmed", time: "Now", done: true, icon: CheckCircle },
              { label: "Processing", time: "~1 day", done: false, active: true, icon: Clock },
              { label: "Shipped", time: "~2 days", done: false, icon: Truck },
              { label: "Delivered", time: "~4-5 days", done: false, icon: Package },
            ].map((s, i) => (
              <div key={i} className="flex gap-2.5">
                <div className="flex flex-col items-center">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${s.done ? "bg-[#34c759]" : s.active ? "bg-[#0f172a]" : "bg-[#f2f2f7]"}`}>
                    <s.icon size={9} className={s.done || s.active ? "text-white" : "text-[#c8c8cc]"} />
                  </div>
                  {i < 3 && <div className={`w-px h-5 ${s.done ? "bg-[#34c759]" : "bg-[#eeeef0]"}`} />}
                </div>
                <div className="pb-2">
                  <p className={`text-[0.5625rem] ${s.done || s.active ? "text-[#1c1c1e]" : "text-[#aeaeb2]"}`}>{s.label}</p>
                  <p className="text-[0.4375rem] text-[#c8c8cc]">{s.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/portfolio")} className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-[0.75rem] cursor-pointer">Back to Portfolio</button>
        </div>
      )}
    </div>
  );
}

// ─── Mobile Trust ────────────────────────────────────
function MobileTrust() {
  const navigate = useNavigate();
  return (
    <div className="pb-4 px-4 pt-3">
      <div className="text-center mb-4">
        <div className="w-8 h-8 bg-[#0f172a] rounded-lg flex items-center justify-center mx-auto mb-2"><Shield size={14} className="text-white" /></div>
        <h1 className="text-[0.9375rem] text-[#1c1c1e]">How FracX Works</h1>
      </div>
      {[
        { icon: Lock, title: "1. Custody", desc: "Graded cards stored in certified vaults, split into 100 shares." },
        { icon: Layers, title: "2. Trade", desc: "Buy/sell instantly via AMM. 0.5% fee." },
        { icon: Package, title: "3. Redeem", desc: "Own 100/100 shares to claim the physical card." },
      ].map((s, i) => (
        <div key={i} className="bg-white border border-[#e8e8ec] rounded-xl p-3 mb-2 flex items-start gap-3">
          <s.icon size={16} className="text-[#0f172a] mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-[0.6875rem] text-[#1c1c1e] mb-0.5">{s.title}</h3>
            <p className="text-[0.5625rem] text-[#8e8e93] leading-relaxed">{s.desc}</p>
          </div>
        </div>
      ))}
      <div className="bg-[#fff8e6] border border-[#ffd60a]/20 rounded-xl p-3 mt-3 flex items-start gap-2">
        <AlertTriangle size={12} className="text-[#ff9500] mt-0.5 flex-shrink-0" />
        <p className="text-[0.5rem] text-[#8e8e93] leading-relaxed">This is a demo. No real assets or funds. Trading involves risk.</p>
      </div>
      <button onClick={() => navigate("/markets")} className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-[0.75rem] mt-4 cursor-pointer flex items-center justify-center gap-1.5">
        Explore Markets <ArrowRight size={12} />
      </button>
    </div>
  );
}

// ─── Mobile Auth ───────────────────��─────────────────
function MobileAuth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="px-6 pt-10">
      <div className="text-center mb-6">
        <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex items-center justify-center mx-auto mb-3"><Layers size={18} className="text-white" /></div>
        <h1 className="text-[1rem] text-[#1c1c1e]">{isLogin ? "Welcome back" : "Join FracX"}</h1>
        <p className="text-[0.5625rem] text-[#aeaeb2] mt-0.5">{isLogin ? "Sign in to your account" : "Create your trading account"}</p>
      </div>
      <div className="flex gap-px bg-[#eeeef0] rounded-lg p-0.5 mb-4">
        <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 rounded-lg text-[0.6875rem] cursor-pointer ${isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>Sign In</button>
        <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 rounded-lg text-[0.6875rem] cursor-pointer ${!isLogin ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>Sign Up</button>
      </div>
      <div className="space-y-3">
        {!isLogin && (
          <div className="flex items-center bg-[#f2f2f7] rounded-lg px-3 py-3 gap-2">
            <User size={14} className="text-[#aeaeb2]" />
            <input placeholder="Full Name" className="bg-transparent text-[0.75rem] outline-none w-full" />
          </div>
        )}
        <div className="flex items-center bg-[#f2f2f7] rounded-lg px-3 py-3 gap-2">
          <Mail size={14} className="text-[#aeaeb2]" />
          <input type="email" placeholder="Email" className="bg-transparent text-[0.75rem] outline-none w-full" />
        </div>
        <div className="flex items-center bg-[#f2f2f7] rounded-lg px-3 py-3 gap-2">
          <Lock size={14} className="text-[#aeaeb2]" />
          <input type="password" placeholder="Password" className="bg-transparent text-[0.75rem] outline-none w-full" />
        </div>
        <button onClick={() => navigate("/markets")} className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-[0.75rem] cursor-pointer active:bg-[#1e293b]">
          {isLogin ? "Sign In" : "Create Account"}
        </button>
      </div>
      <p className="text-[0.4375rem] text-[#c8c8cc] text-center mt-4">Demo only — no real accounts.</p>
    </div>
  );
}

// ─── Mobile 404 ──────────────────────────────────────
function Mobile404() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center px-6 pt-20">
      <p className="text-[2rem] text-[#e8e8ec] font-[JetBrains_Mono,monospace] mb-2">404</p>
      <p className="text-[0.75rem] text-[#636366] mb-4">Page not found</p>
      <button onClick={() => navigate("/")} className="bg-[#0f172a] text-white px-4 py-2 rounded-lg text-[0.6875rem] cursor-pointer">Go Home</button>
    </div>
  );
}

// ─── Main Router ─────────────────────────────────────
export function MobileApp() {
  const location = useLocation();
  const path = location.pathname;

  if (path === "/" || path === "") return <MobileHome />;
  if (path === "/markets") return <MobileMarkets />;
  if (path.startsWith("/card/")) return <MobileTrading cardId={path.split("/card/")[1]} />;
  if (path === "/portfolio") return <MobilePortfolio />;
  if (path.startsWith("/redeem/")) return <MobileRedeem cardId={path.split("/redeem/")[1]} />;
  if (path === "/redeem") return <MobileRedeem />;
  if (path === "/trust") return <MobileTrust />;
  if (path === "/auth") return <MobileAuth />;
  return <Mobile404 />;
}