import { useParams, useNavigate } from "react-router";
import { CARDS, RECENT_TRADES, TRADING_FEE, formatCurrency, formatCompact } from "../mockData";
import { ArrowLeft, CheckCircle, AlertTriangle, Shield, Lock, Clock, Package, Zap } from "lucide-react";
import { useState, useMemo } from "react";

export function Trading() {
  const { id } = useParams();
  const navigate = useNavigate();
  const card = CARDS.find((c) => c.id === id) || CARDS[0];

  const [orderTab, setOrderTab] = useState<"buy" | "sell">("buy");
  const [inputMode, setInputMode] = useState<"shares" | "amount">("shares");
  const [sharesInput, setSharesInput] = useState(5);
  const [amountInput, setAmountInput] = useState(1000);
  const [timeframe, setTimeframe] = useState("1W");
  const [bottomTab, setBottomTab] = useState<"trades" | "orders" | "info" | "redeem">("trades");
  const [showConfirm, setShowConfirm] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"chart" | "trade">("chart");

  const shares = inputMode === "shares" ? sharesInput : Math.floor(amountInput / card.price);
  const subtotal = shares * card.price;
  const fee = subtotal * TRADING_FEE;
  const total = subtotal + fee;

  const chartData = useMemo(() => card.sparkline.map((y, i) => ({ x: (i / (card.sparkline.length - 1)) * 100, y })), [card.sparkline]);
  const chartMin = Math.min(...chartData.map((p) => p.y));
  const chartMax = Math.max(...chartData.map((p) => p.y));
  const chartRange = chartMax - chartMin || 1;

  const handleConfirmOrder = () => {
    setShowConfirm(false);
    setOrderComplete(true);
    setTimeout(() => { setOrderComplete(false); navigate("/portfolio"); }, 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 py-3 pb-20 md:pb-3 font-[Inter,sans-serif]">
      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-end sm:items-center justify-center backdrop-blur-sm p-0 sm:p-4" onClick={() => setShowConfirm(false)}>
          <div className="bg-white rounded-t-xl sm:rounded border border-[#e8e8ec] w-full sm:max-w-sm p-4 sm:p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[0.9375rem] sm:text-[0.8125rem] text-[#1c1c1e]">Confirm Instant {orderTab === "buy" ? "Buy" : "Sell"}</h3>
              <span className={`text-[0.5625rem] px-1.5 py-0.5 rounded ${orderTab === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>{orderTab.toUpperCase()}</span>
            </div>
            <div className="bg-[#fafbfc] rounded p-3 space-y-2 mb-4">
              {[
                { l: "Card", v: `${card.ticker} — ${card.player}` },
                { l: "Shares", v: `${shares}` },
                { l: "Price/Share", v: formatCurrency(card.price) },
                { l: "Subtotal", v: formatCurrency(subtotal) },
                { l: "Trading Fee (0.5%)", v: formatCurrency(fee) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.75rem] sm:text-[0.625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#eeeef0] pt-2 flex justify-between">
                <span className="text-[0.8125rem] sm:text-[0.6875rem] text-[#1c1c1e]">Total</span>
                <span className="text-[0.875rem] sm:text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(false)} className="flex-1 border border-[#d4d4d8] text-[#636366] py-2.5 sm:py-1.5 rounded text-[0.8125rem] sm:text-[0.625rem] cursor-pointer hover:bg-[#f2f2f7] transition-colors">Cancel</button>
              <button onClick={handleConfirmOrder} className={`flex-1 py-2.5 sm:py-1.5 rounded text-[0.8125rem] sm:text-[0.625rem] text-white cursor-pointer transition-colors ${orderTab === "buy" ? "bg-[#34c759] hover:bg-[#2db84e]" : "bg-[#ff3b30] hover:bg-[#e5352b]"}`}>
                Confirm {orderTab === "buy" ? "Buy" : "Sell"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {orderComplete && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 sm:top-4 sm:right-4 sm:left-auto sm:translate-x-0 z-50 bg-[#34c759] text-white px-4 py-2 rounded shadow-lg flex items-center gap-2 text-[0.8125rem] sm:text-[0.6875rem]">
          <CheckCircle size={14} /> Order filled — {shares} shares of {card.ticker}
        </div>
      )}

      <button onClick={() => navigate("/markets")} className="flex items-center gap-1 text-[0.75rem] sm:text-[0.625rem] text-[#aeaeb2] hover:text-[#636366] mb-2 cursor-pointer transition-colors">
        <ArrowLeft size={12} /> Markets
      </button>

      {/* Card Header — mobile-friendly */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-3 overflow-hidden">
        {/* Hero Section: Large image + card info */}
        <div className="flex flex-col sm:flex-row">
          {/* Card Image — large and prominent */}
          <div className="relative w-full sm:w-48 lg:w-56 flex-shrink-0 bg-[#f8f8fa]">
            <div className="aspect-[3/4] sm:aspect-auto sm:h-full overflow-hidden">
              <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
            </div>
            {/* Grade badge overlaid */}
            <div className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-[0.6875rem] sm:text-[0.5625rem] font-[JetBrains_Mono,monospace]">
              {card.grade}
            </div>
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
              {card.verified && (
                <div className="bg-[#34c759]/90 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.5rem] flex items-center gap-0.5">
                  <CheckCircle size={8} /> Vault Verified
                </div>
              )}
            </div>
            {/* Category badge */}
            <div className={`absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded text-[0.5625rem] sm:text-[0.5rem] backdrop-blur-sm ${card.category === "Sports" ? "bg-blue-500/80 text-white" : "bg-yellow-500/80 text-white"}`}>
              {card.category}{card.sport ? ` · ${card.sport}` : ""}
            </div>
          </div>

          {/* Card Details */}
          <div className="flex-1 p-4 sm:p-4 lg:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[1rem] sm:text-[0.875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                    <span className="text-[0.625rem] sm:text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded font-[JetBrains_Mono,monospace]">{card.year}</span>
                  </div>
                  <h1 className="text-[0.9375rem] sm:text-[0.8125rem] text-[#3a3a3c] leading-snug mb-1.5">{card.name}</h1>
                  <p className="text-[0.75rem] sm:text-[0.625rem] text-[#aeaeb2] leading-relaxed line-clamp-2">{card.description}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[1.375rem] sm:text-[1.125rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums tracking-tight">{formatCurrency(card.price)}</p>
                  <p className={`text-[0.8125rem] sm:text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                    {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                  </p>
                  <p className="text-[0.5625rem] sm:text-[0.4375rem] text-[#c8c8cc] mt-0.5">per share</p>
                </div>
              </div>

              {/* Key Details Chips */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {[
                  { label: "Grader", value: card.grader },
                  { label: "Cert #", value: card.certNumber },
                  { label: "Set", value: card.set },
                  { label: "Vault", value: card.vaultLocation.split(",")[0] },
                ].map((chip) => (
                  <div key={chip.label} className="bg-[#f8f8fa] border border-[#eeeef0] rounded px-2 py-1 sm:px-1.5 sm:py-0.5">
                    <span className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block">{chip.label}</span>
                    <span className="text-[0.625rem] sm:text-[0.5rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{chip.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Share Ownership Bar */}
            <div className="mt-3 pt-3 border-t border-[#f2f2f7]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[0.5625rem] sm:text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider">Share Ownership</span>
                <span className="text-[0.625rem] sm:text-[0.5rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{100 - card.availableShares}/100 owned</span>
              </div>
              <div className="w-full h-2 sm:h-1.5 bg-[#eeeef0] rounded-full overflow-hidden">
                <div className="h-full bg-[#0f172a] rounded-full transition-all" style={{ width: `${100 - card.availableShares}%` }} />
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[0.5rem] sm:text-[0.375rem] text-[#c8c8cc]">{card.availableShares} shares available to buy</span>
                <span className="text-[0.5rem] sm:text-[0.375rem] text-[#c8c8cc]">Card Value: {formatCurrency(card.price * 100)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip — Desktop */}
        <div className="hidden sm:flex items-center divide-x divide-[#f2f2f7] border-t border-[#eeeef0] bg-[#fafbfc]">
          {[
            { label: "Card Value", value: formatCurrency(card.price * 100) },
            { label: "24h Vol", value: formatCompact(card.volume24h) },
            { label: "24h High", value: formatCurrency(card.high24h) },
            { label: "24h Low", value: formatCurrency(card.low24h) },
            { label: "Liquidity", value: formatCompact(card.liquidity) },
            { label: "Available", value: `${card.availableShares}/100` },
          ].map((s, i) => (
            <div key={i} className="px-3 py-2 flex-shrink-0">
              <p className="text-[0.375rem] text-[#aeaeb2] uppercase tracking-wider">{s.label}</p>
              <p className="text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums text-[#1c1c1e]">{s.value}</p>
            </div>
          ))}
        </div>
        {/* Mobile mini stats */}
        <div className="sm:hidden grid grid-cols-3 divide-x divide-[#f2f2f7] border-t border-[#eeeef0] bg-[#fafbfc]">
          {[
            { label: "24h Volume", value: formatCompact(card.volume24h) },
            { label: "24h High", value: formatCurrency(card.high24h) },
            { label: "Liquidity", value: formatCompact(card.liquidity) },
          ].map((s, i) => (
            <div key={i} className="px-2 py-2 text-center">
              <p className="text-[0.4375rem] text-[#aeaeb2] uppercase">{s.label}</p>
              <p className="text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums text-[#1c1c1e]">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Tab Switcher: Chart / Trade */}
      <div className="sm:hidden flex gap-px bg-[#eeeef0] rounded p-px mb-3">
        <button onClick={() => setMobilePanel("chart")} className={`flex-1 py-2 rounded text-[0.75rem] cursor-pointer transition-all ${mobilePanel === "chart" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>Chart & Info</button>
        <button onClick={() => setMobilePanel("trade")} className={`flex-1 py-2 rounded text-[0.75rem] cursor-pointer transition-all ${mobilePanel === "trade" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>Trade</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {/* Left — Chart + Tabs (hidden on mobile when trade panel selected) */}
        <div className={`lg:col-span-3 space-y-3 ${mobilePanel === "trade" ? "hidden sm:block" : ""}`}>
          {/* Chart */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex gap-px bg-[#eeeef0] rounded p-px">
                {["1H", "1D", "1W", "1M"].map((tf) => (
                  <button key={tf} onClick={() => setTimeframe(tf)} className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded text-[0.6875rem] sm:text-[0.5rem] cursor-pointer transition-all ${timeframe === tf ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>{tf}</button>
                ))}
              </div>
              <span className="text-[0.5rem] text-[#c8c8cc] hidden sm:flex items-center gap-1"><Clock size={7} /> Share Price</span>
            </div>
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col justify-between text-[0.375rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums py-1">
                <span>${chartMax.toFixed(0)}</span>
                <span>${((chartMax + chartMin) / 2).toFixed(0)}</span>
                <span>${chartMin.toFixed(0)}</span>
              </div>
              <svg viewBox="0 0 100 40" className="w-full h-44 sm:h-40 ml-10" preserveAspectRatio="none" style={{ width: "calc(100% - 40px)" }}>
                {[0, 10, 20, 30, 40].map((y) => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#f2f2f7" strokeWidth="0.2" />)}
                {[0, 25, 50, 75, 100].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="40" stroke="#f2f2f7" strokeWidth="0.2" />)}
                <defs>
                  <linearGradient id={`cg-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={card.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0.1" />
                    <stop offset="100%" stopColor={card.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`M ${chartData.map((p) => `${p.x},${40 - ((p.y - chartMin) / chartRange) * 36 - 2}`).join(" L ")} L 100,40 L 0,40 Z`} fill={`url(#cg-${card.id})`} />
                <polyline fill="none" stroke={card.change24h >= 0 ? "#34c759" : "#ff3b30"} strokeWidth="0.4" points={chartData.map((p) => `${p.x},${40 - ((p.y - chartMin) / chartRange) * 36 - 2}`).join(" ")} />
                <line x1="0" y1={40 - ((chartData[chartData.length - 1].y - chartMin) / chartRange) * 36 - 2} x2="100" y2={40 - ((chartData[chartData.length - 1].y - chartMin) / chartRange) * 36 - 2} stroke={card.change24h >= 0 ? "#34c759" : "#ff3b30"} strokeWidth="0.15" strokeDasharray="1 1" />
              </svg>
            </div>
          </div>

          {/* Bottom Tabs */}
          <div className="bg-white border border-[#e8e8ec] rounded">
            <div className="flex border-b border-[#eeeef0] overflow-x-auto">
              {(["trades", "orders", "info", "redeem"] as const).map((t) => (
                <button key={t} onClick={() => setBottomTab(t)} className={`px-3 py-2 sm:py-1.5 text-[0.75rem] sm:text-[0.625rem] cursor-pointer border-b-2 transition-colors flex-shrink-0 ${bottomTab === t ? "border-[#0f172a] text-[#1c1c1e]" : "border-transparent text-[#8e8e93] hover:text-[#636366]"}`}>
                  {t === "trades" ? "Recent Trades" : t === "orders" ? "My Orders" : t === "info" ? "Card Info" : "Redemption"}
                </button>
              ))}
            </div>
            <div className="p-3">
              {bottomTab === "trades" && (
                <div>
                  <div className="flex justify-between text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider mb-1 px-1">
                    <span>Price</span><span>Shares</span><span>Time</span>
                  </div>
                  {RECENT_TRADES.map((t, i) => (
                    <div key={i} className="flex justify-between text-[0.6875rem] sm:text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums py-0.5 sm:py-px px-1">
                      <span className={t.side === "buy" ? "text-[#34c759]" : "text-[#ff3b30]"}>${t.price.toFixed(2)}</span>
                      <span className="text-[#1c1c1e]">{t.size}</span>
                      <span className="text-[#aeaeb2]">{t.time}</span>
                    </div>
                  ))}
                </div>
              )}
              {bottomTab === "orders" && (
                <div className="text-center py-8 sm:py-6">
                  <p className="text-[0.75rem] sm:text-[0.625rem] text-[#aeaeb2]">No recent orders for this card.</p>
                  <p className="text-[0.625rem] sm:text-[0.5rem] text-[#c8c8cc] mt-0.5">Your filled orders will appear here.</p>
                </div>
              )}
              {bottomTab === "info" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1">
                  {[
                    { l: "Player/Character", v: card.player },
                    { l: "Year", v: `${card.year}` },
                    { l: "Set", v: card.set },
                    { l: "Grade", v: card.grade },
                    { l: "Grader", v: card.grader },
                    { l: "Cert #", v: card.certNumber },
                    { l: "Vault", v: card.vaultLocation },
                    { l: "Total Shares", v: "100" },
                  ].map((r) => (
                    <div key={r.l} className="flex justify-between py-1.5 sm:py-1 border-b border-[#f5f5f7]">
                      <span className="text-[0.6875rem] sm:text-[0.5rem] text-[#aeaeb2]">{r.l}</span>
                      <span className="text-[0.6875rem] sm:text-[0.5rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{r.v}</span>
                    </div>
                  ))}
                  <div className="col-span-1 sm:col-span-2 md:col-span-4 mt-2">
                    <p className="text-[0.75rem] sm:text-[0.5625rem] text-[#8e8e93] leading-relaxed">{card.description}</p>
                  </div>
                </div>
              )}
              {bottomTab === "redeem" && (
                <div className="text-center py-6 sm:py-4">
                  <Package size={24} className="text-[#c8c8cc] mx-auto mb-2" />
                  <p className="text-[0.8125rem] sm:text-[0.6875rem] text-[#1c1c1e] mb-1">Physical Card Redemption</p>
                  <p className="text-[0.6875rem] sm:text-[0.5625rem] text-[#aeaeb2] mb-3">Own all 100/100 shares to redeem the physical card from the vault.</p>
                  <div className="inline-flex items-center gap-2 bg-[#fafbfc] rounded px-3 py-2 border border-[#eeeef0]">
                    <div className="w-20 h-2 bg-[#eeeef0] rounded-full overflow-hidden">
                      <div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${100 - card.availableShares}%` }} />
                    </div>
                    <span className="text-[0.6875rem] sm:text-[0.5625rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{100 - card.availableShares}/100</span>
                  </div>
                  <p className="text-[0.5625rem] sm:text-[0.4375rem] text-[#c8c8cc] mt-2">Shipping cost paid by owner during redemption.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right — Trade Panel */}
        <div className={`lg:col-span-1 ${mobilePanel === "chart" ? "hidden sm:block" : ""}`}>
          <div className="bg-white border border-[#e8e8ec] rounded p-3 sm:sticky sm:top-16 space-y-3">
            {/* Buy/Sell */}
            <div className="flex gap-px bg-[#eeeef0] rounded p-px">
              <button onClick={() => setOrderTab("buy")} className={`flex-1 py-2 sm:py-1.5 rounded text-[0.8125rem] sm:text-[0.625rem] cursor-pointer transition-all ${orderTab === "buy" ? "bg-[#34c759] text-white shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Buy</button>
              <button onClick={() => setOrderTab("sell")} className={`flex-1 py-2 sm:py-1.5 rounded text-[0.8125rem] sm:text-[0.625rem] cursor-pointer transition-all ${orderTab === "sell" ? "bg-[#ff3b30] text-white shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sell</button>
            </div>

            {/* Order Type */}
            <div className="flex items-center justify-between">
              <span className="text-[0.625rem] sm:text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider">Order Type</span>
              <div className="flex gap-1">
                <span className="text-[0.625rem] sm:text-[0.5rem] text-[#1c1c1e] bg-[#f2f2f7] px-2 sm:px-1.5 py-0.5 rounded flex items-center gap-0.5"><Zap size={8} /> Instant</span>
                <span className="text-[0.5625rem] sm:text-[0.4375rem] text-[#c8c8cc] bg-[#f2f2f7] px-2 sm:px-1.5 py-0.5 rounded opacity-50 cursor-not-allowed">Limit <span className="text-[0.375rem]">(soon)</span></span>
              </div>
            </div>

            {/* Input Mode Toggle */}
            <div className="flex gap-px bg-[#eeeef0] rounded p-px">
              <button onClick={() => setInputMode("shares")} className={`flex-1 py-1.5 sm:py-1 rounded text-[0.6875rem] sm:text-[0.5rem] cursor-pointer transition-all ${inputMode === "shares" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>By Shares</button>
              <button onClick={() => setInputMode("amount")} className={`flex-1 py-1.5 sm:py-1 rounded text-[0.6875rem] sm:text-[0.5rem] cursor-pointer transition-all ${inputMode === "amount" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>By Amount ($)</button>
            </div>

            {/* Input */}
            {inputMode === "shares" ? (
              <div>
                <label className="text-[0.5625rem] sm:text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Shares (max {card.availableShares})</label>
                <input type="number" min={1} max={card.availableShares} value={sharesInput} onChange={(e) => setSharesInput(Math.min(card.availableShares, Math.max(1, Number(e.target.value))))} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2.5 sm:py-1.5 text-[1rem] sm:text-[0.75rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                <div className="flex gap-1 mt-2">
                  {[1, 5, 10, 25].map((n) => (
                    <button key={n} onClick={() => setSharesInput(Math.min(n, card.availableShares))} className={`flex-1 py-1.5 sm:py-0.5 rounded text-[0.625rem] sm:text-[0.4375rem] cursor-pointer transition-all ${sharesInput === n ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#8e8e93] hover:text-[#636366]"}`}>{n}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <label className="text-[0.5625rem] sm:text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Amount (USD)</label>
                <input type="number" min={card.price} value={amountInput} onChange={(e) => setAmountInput(Math.max(0, Number(e.target.value)))} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-3 py-2.5 sm:py-1.5 text-[1rem] sm:text-[0.75rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                <p className="text-[0.5625rem] sm:text-[0.4375rem] text-[#c8c8cc] mt-1 font-[JetBrains_Mono,monospace]">= {shares} shares @ {formatCurrency(card.price)}/share</p>
              </div>
            )}

            {/* Fee Breakdown */}
            <div className="bg-[#fafbfc] border border-[#eeeef0] rounded p-3 sm:p-2.5 space-y-1.5 sm:space-y-1">
              {[
                { l: `${shares} shares × ${formatCurrency(card.price)}`, v: formatCurrency(subtotal) },
                { l: "Trading fee (0.5%)", v: formatCurrency(fee) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.6875rem] sm:text-[0.5rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#eeeef0] pt-1.5 flex justify-between">
                <span className="text-[0.75rem] sm:text-[0.5625rem] text-[#1c1c1e]">Est. Total</span>
                <span className="text-[0.8125rem] sm:text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            {/* CTA */}
            <button onClick={() => setShowConfirm(true)} className={`w-full py-3 sm:py-2 rounded text-[0.8125rem] sm:text-[0.625rem] cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-sm ${orderTab === "buy" ? "bg-[#34c759] hover:bg-[#2db84e] active:bg-[#28a745] text-white" : "bg-[#ff3b30] hover:bg-[#e5352b] active:bg-[#cc2f28] text-white"}`}>
              <Zap size={12} /> Instant {orderTab === "buy" ? "Buy" : "Sell"} — {formatCurrency(total)}
            </button>

            {/* Trust */}
            <div className="space-y-1.5 sm:space-y-1 pt-2 sm:pt-1 border-t border-[#f2f2f7]">
              {[
                { icon: Shield, text: "Card stored in certified vault" },
                { icon: Lock, text: "Instant AMM liquidity" },
                { icon: Package, text: "Redeem at 100/100 shares" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[0.5625rem] sm:text-[0.4375rem] text-[#c8c8cc]">
                  <item.icon size={9} className="text-[#34c759]" /> {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}