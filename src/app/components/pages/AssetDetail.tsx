import { useParams, useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton, WireframeTable } from "../WireframeBox";
import { ASSETS, ORDER_BOOK_BIDS, ORDER_BOOK_ASKS, RECENT_TRADES, TRANSACTIONS, formatCurrency, formatCompact } from "../mockData";
import { ArrowLeft, Shield, CheckCircle, AlertTriangle, CreditCard, Coins, Clock, Lock, PackageOpen } from "lucide-react";
import { useState, useMemo } from "react";

type BottomTab = "book" | "trades" | "history" | "info";

export function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isWireframe, mode } = useViewMode();
  const asset = ASSETS.find((a) => a.id === id) || ASSETS[0];
  const pricePerUnit = asset.price / asset.totalUnits;
  const availPct = Math.round((asset.availableUnits / asset.totalUnits) * 100);
  const spread = ((asset.ask - asset.bid) / asset.price * 100).toFixed(3);

  const [orderTab, setOrderTab] = useState<"buy" | "sell">("buy");
  const [orderMode, setOrderMode] = useState<"percent" | "units">("percent");
  const [percent, setPercent] = useState(5);
  const [units, setUnits] = useState(5);
  const [timeframe, setTimeframe] = useState("1W");
  const [bottomTab, setBottomTab] = useState<BottomTab>("book");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Filter order history for this asset
  const assetHistory = TRANSACTIONS.filter((tx) => tx.assetId === asset.id);

  const BOTTOM_TABS: { key: BottomTab; label: string }[] = [
    { key: "book", label: "Order Book" },
    { key: "trades", label: "Recent Trades" },
    { key: "history", label: "Order History" },
    { key: "info", label: "Asset Info" },
  ];

  const effectiveUnits = orderMode === "percent" ? Math.max(1, Math.round((percent / 100) * asset.availableUnits)) : units;
  const subtotal = effectiveUnits * pricePerUnit;
  const platformFee = subtotal * 0.015;
  const escrowFee = subtotal * 0.005;
  const total = subtotal + platformFee + escrowFee;

  const chartData = useMemo(() => {
    return asset.sparkline.map((y, i) => ({ x: (i / (asset.sparkline.length - 1)) * 100, y }));
  }, [asset.sparkline]);
  const chartMin = Math.min(...chartData.map((p) => p.y));
  const chartMax = Math.max(...chartData.map((p) => p.y));
  const chartRange = chartMax - chartMin || 1;
  const maxBookSize = Math.max(...ORDER_BOOK_BIDS.map((b) => b.size), ...ORDER_BOOK_ASKS.map((a) => a.size));

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-3 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">C. Asset Detail — Trading View</h2>
        <WireframeButton onClick={() => navigate("/explore")}>← Markets</WireframeButton>
        <WireframeBox label="Asset Header: Ticker · Price · 24h Chg · Bid · Ask · Spread · Volume · High · Low" className="h-10" />
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2 space-y-3">
            <WireframeBox label="Price Chart + Grid Lines + Timeframe Tabs (1H/1D/1W/1M/ALL)" className="h-44" />
            <div className="grid grid-cols-2 gap-3">
              <WireframeBox label="Order Book (Bids / Asks with depth bars)" className="h-40" />
              <WireframeBox label="Recent Trades (Price, Size, Time, Side)" className="h-40" />
            </div>
            <WireframeBox label="Asset Info Panel (Seller, Category, Units, Description)" className="h-20" />
          </div>
          <div className="space-y-3">
            <WireframeBox label="Order Panel (Buy/Sell, %, Units, Fees, Payment, CTA)" className="min-h-[300px]" />
            <WireframeBox label="Trust Indicators" className="h-12" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-3 font-[Inter,sans-serif]">
      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center backdrop-blur-sm" onClick={() => setShowConfirmModal(false)}>
          <div className="bg-white rounded border border-[#e8e8ec] w-full max-w-sm p-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[0.875rem] text-[#1c1c1e]">Confirm Order</h3>
              <span className={`text-[0.5625rem] px-1.5 py-0.5 rounded ${orderTab === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>
                {orderTab.toUpperCase()}
              </span>
            </div>
            <div className="space-y-1.5 mb-4 bg-[#fafbfc] rounded p-3">
              {[
                { l: "Asset", v: `${asset.ticker} — ${asset.name}` },
                { l: "Quantity", v: `${effectiveUnits} ${asset.unit}` },
                { l: "Unit Price", v: formatCurrency(pricePerUnit) },
                { l: "Subtotal", v: formatCurrency(subtotal) },
                { l: "Platform Fee", v: formatCurrency(platformFee) },
                { l: "Escrow Fee", v: formatCurrency(escrowFee) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.6875rem]">
                  <span className="text-[#8e8e93]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#e8e8ec] pt-1.5 flex justify-between">
                <span className="text-[0.75rem] text-[#1c1c1e]">Total</span>
                <span className="text-[0.8125rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirmModal(false)} className="flex-1 border border-[#d4d4d8] text-[#636366] py-1.5 rounded text-[0.6875rem] cursor-pointer hover:bg-[#f2f2f7] transition-colors">Cancel</button>
              <button onClick={() => { setShowConfirmModal(false); navigate("/portfolio"); }} className={`flex-1 py-1.5 rounded text-[0.6875rem] text-white cursor-pointer transition-colors ${orderTab === "buy" ? "bg-[#34c759] hover:bg-[#2db84e]" : "bg-[#ff3b30] hover:bg-[#e5352b]"}`}>Confirm Order</button>
            </div>
          </div>
        </div>
      )}

      <button onClick={() => navigate("/explore")} className="flex items-center gap-1 text-[0.6875rem] text-[#aeaeb2] hover:text-[#636366] mb-2 cursor-pointer transition-colors">
        <ArrowLeft size={12} /> Back to Markets
      </button>

      {/* Market Stats Strip */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-3">
        <div className="flex items-center divide-x divide-[#f2f2f7] overflow-x-auto">
          <div className="px-3 py-2 flex items-center gap-2 flex-shrink-0">
            <div className="w-6 h-6 rounded bg-[#f2f2f7] overflow-hidden"><img src={asset.image} alt="" className="w-full h-full object-cover" /></div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                {asset.sellerVerified ? <CheckCircle size={9} className="text-[#34c759]" /> : <AlertTriangle size={9} className="text-[#ff9500]" />}
              </div>
              <span className="text-[0.5rem] text-[#aeaeb2]">{asset.category}</span>
            </div>
          </div>
          {[
            { label: "Last", value: formatCurrency(asset.price), color: "" },
            { label: "24h Chg", value: `${asset.change24h > 0 ? "+" : ""}${asset.change24h.toFixed(2)}%`, color: asset.change24h >= 0 ? "text-[#34c759]" : "text-[#ff3b30]" },
            { label: "Bid", value: formatCurrency(asset.bid), color: "text-[#34c759]" },
            { label: "Ask", value: formatCurrency(asset.ask), color: "text-[#ff3b30]" },
            { label: "Spread", value: `${spread}%`, color: "" },
            { label: "24h Vol", value: formatCompact(asset.volume24h), color: "" },
            { label: "24h High", value: formatCurrency(asset.high24h), color: "" },
            { label: "24h Low", value: formatCurrency(asset.low24h), color: "" },
            { label: "Open Int.", value: `${asset.openInterest}`, color: "" },
          ].map((s, i) => (
            <div key={i} className="px-3 py-2 flex-shrink-0">
              <p className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider leading-tight">{s.label}</p>
              <p className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {/* Left — Chart + Book/Trades + Info */}
        <div className="lg:col-span-3 space-y-3">
          {/* Chart Panel */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex gap-px bg-[#eeeef0] rounded p-px">
                {["1H", "1D", "1W", "1M", "ALL"].map((tf) => (
                  <button key={tf} onClick={() => setTimeframe(tf)} className={`px-2 py-0.5 rounded text-[0.5625rem] cursor-pointer transition-all ${timeframe === tf ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>
                    {tf}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[0.5rem] text-[#c8c8cc]">
                <span className="flex items-center gap-0.5"><Clock size={8} /> Updated 2s ago</span>
                <span>|</span>
                <span>OHLCV</span>
              </div>
            </div>
            <div className="relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-[0.4375rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums py-1">
                <span>{chartMax.toFixed(1)}</span>
                <span>{((chartMax + chartMin) / 2).toFixed(1)}</span>
                <span>{chartMin.toFixed(1)}</span>
              </div>
              <svg viewBox="0 0 100 40" className="w-full h-44 ml-12" preserveAspectRatio="none" style={{ width: "calc(100% - 48px)" }}>
                {/* Grid lines */}
                {[0, 10, 20, 30, 40].map((y) => (
                  <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#f2f2f7" strokeWidth="0.2" />
                ))}
                {[0, 25, 50, 75, 100].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="40" stroke="#f2f2f7" strokeWidth="0.2" />
                ))}
                <defs>
                  <linearGradient id={`cg-${asset.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={asset.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0.12" />
                    <stop offset="100%" stopColor={asset.change24h >= 0 ? "#34c759" : "#ff3b30"} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`M ${chartData.map((p) => `${p.x},${40 - ((p.y - chartMin) / chartRange) * 36 - 2}`).join(" L ")} L 100,40 L 0,40 Z`}
                  fill={`url(#cg-${asset.id})`}
                />
                <polyline
                  fill="none"
                  stroke={asset.change24h >= 0 ? "#34c759" : "#ff3b30"}
                  strokeWidth="0.4"
                  points={chartData.map((p) => `${p.x},${40 - ((p.y - chartMin) / chartRange) * 36 - 2}`).join(" ")}
                />
                {/* Current price line */}
                <line x1="0" y1={40 - ((chartData[chartData.length - 1].y - chartMin) / chartRange) * 36 - 2} x2="100" y2={40 - ((chartData[chartData.length - 1].y - chartMin) / chartRange) * 36 - 2} stroke={asset.change24h >= 0 ? "#34c759" : "#ff3b30"} strokeWidth="0.15" strokeDasharray="1 1" />
              </svg>
            </div>
          </div>

          {/* Bottom Tabs */}
          <div className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
            {/* Tab bar */}
            <div className="flex border-b border-[#f2f2f7] px-2 pt-1 gap-0.5">
              {BOTTOM_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setBottomTab(tab.key)}
                  className={`px-3 py-1.5 text-[0.5625rem] rounded-t transition-all cursor-pointer border-b-2 -mb-px ${
                    bottomTab === tab.key
                      ? "border-[#0f172a] text-[#1c1c1e] font-medium"
                      : "border-transparent text-[#aeaeb2] hover:text-[#636366]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Order Book panel */}
            {bottomTab === "book" && (
              <div>
                <div className="px-3 py-1.5 flex items-center justify-end">
                  <span className="text-[0.5rem] text-[#c8c8cc]">Spread: {spread}%</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-[#f2f2f7]">
                  <div className="p-2">
                    <div className="flex justify-between text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider mb-1 px-1">
                      <span>Price (Bid)</span><span>Size</span>
                    </div>
                    {ORDER_BOOK_BIDS.map((b, i) => (
                      <div key={i} className="flex justify-between text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums py-px px-1 relative">
                        <div className="absolute inset-y-0 right-0 bg-[#34c759]/6 rounded-sm" style={{ width: `${(b.size / maxBookSize) * 100}%` }} />
                        <span className="text-[#34c759] relative z-10">{b.price.toFixed(2)}</span>
                        <span className="text-[#636366] relative z-10">{b.size}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2">
                    <div className="flex justify-between text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider mb-1 px-1">
                      <span>Price (Ask)</span><span>Size</span>
                    </div>
                    {ORDER_BOOK_ASKS.map((a, i) => (
                      <div key={i} className="flex justify-between text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums py-px px-1 relative">
                        <div className="absolute inset-y-0 right-0 bg-[#ff3b30]/6 rounded-sm" style={{ width: `${(a.size / maxBookSize) * 100}%` }} />
                        <span className="text-[#ff3b30] relative z-10">{a.price.toFixed(2)}</span>
                        <span className="text-[#636366] relative z-10">{a.size}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Recent Trades panel */}
            {bottomTab === "trades" && (
              <div className="p-2">
                <div className="flex justify-between text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider mb-1 px-1">
                  <span>Price</span><span>Size</span><span>Time</span>
                </div>
                {RECENT_TRADES.map((t, i) => (
                  <div key={i} className="flex justify-between text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums py-px px-1">
                    <span className={t.side === "buy" ? "text-[#34c759]" : "text-[#ff3b30]"}>{t.price.toFixed(2)}</span>
                    <span className="text-[#1c1c1e]">{t.size}</span>
                    <span className="text-[#aeaeb2]">{t.time}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Order History panel */}
            {bottomTab === "history" && (
              <div className="p-2">
                {assetHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 gap-1.5 text-[#aeaeb2]">
                    <PackageOpen size={18} strokeWidth={1.5} />
                    <span className="text-[0.5625rem]">No order history for this asset</span>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-5 text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider mb-1 px-1">
                      <span>Date</span><span>Type</span><span className="text-right">Qty</span><span className="text-right">Price</span><span className="text-right">Total</span>
                    </div>
                    {assetHistory.map((tx) => (
                      <div key={tx.id} className="grid grid-cols-5 text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums py-px px-1 border-b border-[#f5f5f7] last:border-0">
                        <span className="text-[#aeaeb2]">{tx.date}</span>
                        <span className={tx.type === "buy" ? "text-[#34c759]" : "text-[#ff3b30]"}>{tx.type.toUpperCase()}</span>
                        <span className="text-right text-[#1c1c1e]">{tx.quantity}</span>
                        <span className="text-right text-[#1c1c1e]">{formatCurrency(tx.price)}</span>
                        <span className="text-right text-[#1c1c1e]">{formatCurrency(tx.total)}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* Asset Info panel */}
            {bottomTab === "info" && (
              <div className="p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[0.5rem] text-[#aeaeb2]">Listed {asset.listedDate}</span>
                </div>
                <div className="grid grid-cols-4 gap-x-4 gap-y-1">
                  {[
                    { l: "Seller", v: asset.seller },
                    { l: "Category", v: asset.category },
                    { l: "Total Units", v: asset.totalUnits.toLocaleString() + " " + asset.unit },
                    { l: "Available", v: `${asset.availableUnits.toLocaleString()} (${availPct}%)` },
                    { l: "Unit Price", v: formatCurrency(pricePerUnit) },
                    { l: "Min Purchase", v: `${asset.minFraction * 100}%` },
                    { l: "Market Cap", v: formatCompact(asset.marketCap) },
                    { l: "Open Interest", v: `${asset.openInterest} orders` },
                  ].map((r) => (
                    <div key={r.l} className="flex justify-between py-1 border-b border-[#f5f5f7]">
                      <span className="text-[0.5625rem] text-[#aeaeb2]">{r.l}</span>
                      <span className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[0.625rem] text-[#8e8e93] mt-2 leading-relaxed">{asset.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right — Order Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e8e8ec] rounded p-3 sticky top-16 space-y-3">
            <div className="flex gap-px bg-[#eeeef0] rounded p-px">
              <button onClick={() => setOrderTab("buy")} className={`flex-1 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-all ${orderTab === "buy" ? "bg-[#34c759] text-white shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Buy</button>
              <button onClick={() => setOrderTab("sell")} className={`flex-1 py-1.5 rounded text-[0.6875rem] cursor-pointer transition-all ${orderTab === "sell" ? "bg-[#ff3b30] text-white shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>Sell</button>
            </div>

            <div className="flex gap-px bg-[#eeeef0] rounded p-px">
              <button onClick={() => setOrderMode("percent")} className={`flex-1 py-1 rounded text-[0.5625rem] cursor-pointer transition-all ${orderMode === "percent" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>By %</button>
              <button onClick={() => setOrderMode("units")} className={`flex-1 py-1 rounded text-[0.5625rem] cursor-pointer transition-all ${orderMode === "units" ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93]"}`}>By Units</button>
            </div>

            {orderMode === "percent" ? (
              <div>
                <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">% of available ({asset.availableUnits} {asset.unit})</label>
                <div className="flex items-center gap-2">
                  <input type="range" min={1} max={100} value={percent} onChange={(e) => setPercent(Number(e.target.value))} className="flex-1 accent-[#0f172a] cursor-pointer h-1" />
                  <span className="text-[0.75rem] font-[JetBrains_Mono,monospace] text-[#1c1c1e] w-10 text-right tabular-nums">{percent}%</span>
                </div>
                <div className="flex gap-0.5 mt-1.5">
                  {[10, 25, 50, 75, 100].map((p) => (
                    <button key={p} onClick={() => setPercent(p)} className={`flex-1 py-0.5 rounded text-[0.5rem] cursor-pointer transition-all ${percent === p ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#8e8e93] hover:text-[#636366] hover:bg-[#eeeef0]"}`}>{p}%</button>
                  ))}
                </div>
                <p className="text-[0.5rem] text-[#c8c8cc] mt-1 font-[JetBrains_Mono,monospace]">= {effectiveUnits} {asset.unit}</p>
              </div>
            ) : (
              <div>
                <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Quantity ({asset.unit})</label>
                <input type="number" min={1} max={asset.availableUnits} value={units} onChange={(e) => setUnits(Math.min(asset.availableUnits, Math.max(1, Number(e.target.value))))} className="w-full bg-[#f2f2f7] border border-[#e8e8ec] rounded px-2.5 py-1.5 text-[0.75rem] font-[JetBrains_Mono,monospace] outline-none focus:border-[#0f172a] focus:shadow-sm transition-all" />
                <div className="flex gap-0.5 mt-1.5">
                  {[1, 5, 10, 25, 50].map((u) => (
                    <button key={u} onClick={() => setUnits(u)} className={`flex-1 py-0.5 rounded text-[0.5rem] cursor-pointer transition-all ${units === u ? "bg-[#0f172a] text-white" : "bg-[#f2f2f7] text-[#8e8e93] hover:text-[#636366]"}`}>{u}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Fee breakdown */}
            <div className="bg-[#fafbfc] border border-[#eeeef0] rounded p-2.5 space-y-1">
              {[
                { l: `${effectiveUnits} × ${formatCurrency(pricePerUnit)}`, v: formatCurrency(subtotal) },
                { l: "Platform (1.5%)", v: formatCurrency(platformFee) },
                { l: "Escrow (0.5%)", v: formatCurrency(escrowFee) },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[0.5625rem]">
                  <span className="text-[#aeaeb2]">{r.l}</span>
                  <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{r.v}</span>
                </div>
              ))}
              <div className="border-t border-[#e8e8ec] pt-1 flex justify-between">
                <span className="text-[0.625rem] text-[#1c1c1e]">Est. Total</span>
                <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            {/* Payment */}
            <div>
              <label className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider block mb-1">Payment Method</label>
              <div className="flex items-center gap-2 bg-[#f2f2f7] rounded px-2.5 py-1.5 mb-1 border border-transparent">
                <CreditCard size={11} className="text-[#1c1c1e]" />
                <span className="text-[0.625rem] text-[#1c1c1e] flex-1">Fiat (USD)</span>
                <CheckCircle size={10} className="text-[#34c759]" />
              </div>
              <div className="flex items-center gap-2 bg-[#f2f2f7] rounded px-2.5 py-1.5 opacity-40 cursor-not-allowed border border-transparent">
                <Coins size={11} className="text-[#aeaeb2]" />
                <span className="text-[0.625rem] text-[#aeaeb2] flex-1">Stablecoin</span>
                <span className="text-[0.4375rem] bg-[#ff9500]/15 text-[#ff9500] px-1 py-px rounded">Soon</span>
              </div>
            </div>

            <button
              onClick={() => mode === "prototype" ? setShowConfirmModal(true) : navigate(`/buy/${asset.id}`)}
              className={`w-full py-2 rounded text-[0.6875rem] cursor-pointer transition-all flex items-center justify-center gap-1 ${
                orderTab === "buy" ? "bg-[#34c759] hover:bg-[#2db84e] active:bg-[#28a745] text-white shadow-sm" : "bg-[#ff3b30] hover:bg-[#e5352b] active:bg-[#cc2f28] text-white shadow-sm"
              }`}
            >
              <Lock size={10} />
              Place {orderTab === "buy" ? "Buy" : "Sell"} — {formatCurrency(total)}
            </button>

            <div className="space-y-1 pt-1 border-t border-[#f2f2f7]">
              {[
                { icon: Shield, text: "Escrow-protected settlement" },
                { icon: CheckCircle, text: asset.sellerVerified ? "Seller KYC verified" : "Seller unverified — use caution" },
                { icon: Lock, text: "24h cancellation window" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1 text-[0.5rem] text-[#c8c8cc]">
                  <item.icon size={8} className={i === 1 && !asset.sellerVerified ? "text-[#ff9500]" : "text-[#34c759]"} />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
