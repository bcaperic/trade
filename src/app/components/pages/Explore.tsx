import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton, WireframeTable } from "../WireframeBox";
import { ASSETS, MARKET_TABS, MARKET_STATS, formatCurrency, formatCompact } from "../mockData";
import { Search, AlertCircle, PackageOpen, ArrowUpDown, CheckCircle, TrendingUp, TrendingDown, BarChart3, Zap } from "lucide-react";
import { useState, useMemo } from "react";

type SortKey = "price" | "change24h" | "volume24h" | "available";
type SortDir = "asc" | "desc";

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 56;
  const h = 18;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className="flex-shrink-0">
      <polyline fill="none" stroke={positive ? "#34c759" : "#ff3b30"} strokeWidth="1.2" points={points} />
    </svg>
  );
}

export function Explore() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<typeof MARKET_TABS[number]>("All");
  const [sortKey, setSortKey] = useState<SortKey>("volume24h");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [showEmpty, setShowEmpty] = useState(false);
  const [showError, setShowError] = useState(false);

  const filtered = useMemo(() => {
    let list = ASSETS.filter((a) => {
      const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.ticker.toLowerCase().includes(search.toLowerCase());
      if (tab === "Verified") return matchSearch && a.sellerVerified;
      if (tab === "Tangible") return matchSearch && a.type === "Tangible";
      if (tab === "Intangible") return matchSearch && a.type === "Intangible";
      return matchSearch;
    });
    list.sort((a, b) => {
      let va: number, vb: number;
      if (sortKey === "available") { va = a.availableUnits / a.totalUnits; vb = b.availableUnits / b.totalUnits; }
      else { va = a[sortKey]; vb = b[sortKey]; }
      return sortDir === "asc" ? va - vb : vb - va;
    });
    return list;
  }, [search, tab, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-3 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">B. Markets / Explore</h2>
        <div className="grid grid-cols-4 gap-2">
          {["24h Vol", "Markets", "Open Orders", "Top Gainer"].map((l) => (
            <WireframeBox key={l} label={l} className="h-10" dashed={false} />
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <WireframeBox label="Search" className="flex-1 h-7 !p-1" />
          <WireframeBox label="Sort" className="w-28 h-7 !p-1" />
        </div>
        <div className="flex gap-1">{MARKET_TABS.map((t) => (<WireframeButton key={t} primary={t === "All"}>{t}</WireframeButton>))}</div>
        <WireframeTable
          headers={["#", "Asset", "Type", "Last Price", "24h Chg", "Bid", "Ask", "Volume", "Avail.", "Verified", "Action"]}
          rows={ASSETS.map((a, i) => [
            `${i+1}`, `${a.ticker}`, a.type, `$${a.price}`, `${a.change24h}%`, `$${a.bid}`, `$${a.ask}`,
            formatCompact(a.volume24h), `${Math.round((a.availableUnits / a.totalUnits) * 100)}%`,
            a.sellerVerified ? "✓" : "—", "Trade",
          ])}
        />
        <div className="grid grid-cols-2 gap-2">
          <WireframeBox label="Empty State" className="h-16"><p className="text-[0.55rem] text-[#aeaeb2] mt-1">No results</p></WireframeBox>
          <WireframeBox label="Error State" className="h-16"><p className="text-[0.55rem] text-[#aeaeb2] mt-1">Retry</p></WireframeBox>
        </div>
      </div>
    );
  }

  const SortHeader = ({ label, sortKeyProp, align = "left" }: { label: string; sortKeyProp: SortKey; align?: string }) => (
    <th
      className={`text-${align} text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 cursor-pointer hover:text-[#636366] transition-colors select-none`}
      onClick={() => toggleSort(sortKeyProp)}
    >
      <div className={`flex items-center gap-0.5 ${align === "right" ? "justify-end" : ""}`}>
        {label}
        <ArrowUpDown size={8} className={sortKey === sortKeyProp ? "text-[#1c1c1e]" : "opacity-20"} />
      </div>
    </th>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-4 font-[Inter,sans-serif]">
      {/* Market Stats Bar */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-4">
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-[#f2f2f7]">
          {[
            { label: "24h Volume", value: formatCompact(MARKET_STATS.totalVolume24h), icon: BarChart3 },
            { label: "Markets", value: `${MARKET_STATS.totalMarkets}`, icon: null },
            { label: "Open Orders", value: `${MARKET_STATS.activeOrders.toLocaleString()}`, icon: Zap },
            { label: "Top Gainer", value: `${MARKET_STATS.topGainer} +${MARKET_STATS.topGainerPct}%`, color: "text-[#34c759]", icon: TrendingUp },
            { label: "Top Loser", value: `${MARKET_STATS.topLoser} ${MARKET_STATS.topLoserPct}%`, color: "text-[#ff3b30]", icon: TrendingDown },
          ].map((s, i) => (
            <div key={i} className="px-3 py-2 flex items-center gap-2">
              {s.icon && <s.icon size={11} className={s.color || "text-[#c8c8cc]"} />}
              <div>
                <p className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider leading-tight">{s.label}</p>
                <p className={`text-[0.75rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Header + Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <h1 className="text-[1rem] text-[#1c1c1e]">Markets</h1>
          <span className="text-[0.5625rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded font-[JetBrains_Mono,monospace]">{filtered.length} results</span>
        </div>
        <div className="flex gap-1.5 items-center">
          <button onClick={() => setShowEmpty(!showEmpty)} className={`px-2 py-0.5 rounded text-[0.5625rem] border cursor-pointer transition-colors ${showEmpty ? "bg-amber-50 border-amber-200 text-amber-700" : "border-[#e8e8ec] text-[#c8c8cc] hover:text-[#8e8e93]"}`}>Empty</button>
          <button onClick={() => setShowError(!showError)} className={`px-2 py-0.5 rounded text-[0.5625rem] border cursor-pointer transition-colors ${showError ? "bg-red-50 border-red-200 text-red-700" : "border-[#e8e8ec] text-[#c8c8cc] hover:text-[#8e8e93]"}`}>Error</button>
        </div>
      </div>

      {/* Search + Tabs row */}
      <div className="flex flex-col md:flex-row gap-2 mb-4 items-start md:items-center">
        <div className="flex-1 flex items-center bg-white border border-[#e8e8ec] rounded px-2.5 py-1.5 gap-1.5 focus-within:border-[#0f172a] focus-within:shadow-sm transition-all">
          <Search size={12} className="text-[#c8c8cc]" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or ticker..." className="bg-transparent text-[0.75rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
          {search && (
            <button onClick={() => setSearch("")} className="text-[#aeaeb2] hover:text-[#636366] cursor-pointer text-[0.625rem]">Clear</button>
          )}
        </div>
        <div className="flex gap-px bg-[#eeeef0] rounded p-px">
          {MARKET_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded text-[0.6875rem] cursor-pointer transition-all ${
                tab === t ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {showError && (
        <div className="bg-white border border-[#ffcdd2] rounded p-5 text-center mb-4">
          <AlertCircle size={22} className="text-[#ff3b30] mx-auto mb-1.5" />
          <p className="text-[0.8125rem] text-[#d32f2f] mb-0.5">Failed to load market data</p>
          <p className="text-[0.6875rem] text-[#e57373] mb-2.5">WebSocket connection lost. Retrying in 5s...</p>
          <button onClick={() => setShowError(false)} className="bg-[#ff3b30] hover:bg-[#e5352b] active:bg-[#cc2f28] text-white px-3 py-1 rounded text-[0.6875rem] cursor-pointer transition-colors">Retry Now</button>
        </div>
      )}

      {/* Empty */}
      {showEmpty && !showError && (
        <div className="bg-white border border-dashed border-[#d4d4d8] rounded p-8 text-center mb-4">
          <PackageOpen size={24} className="text-[#d4d4d8] mx-auto mb-2" />
          <p className="text-[0.8125rem] text-[#636366] mb-0.5">No markets match your criteria</p>
          <p className="text-[0.6875rem] text-[#aeaeb2] mb-3">Try a different search term or change your filters.</p>
          <button onClick={() => { setSearch(""); setTab("All"); setShowEmpty(false); }} className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-3 py-1 rounded text-[0.6875rem] cursor-pointer transition-colors">Clear All Filters</button>
        </div>
      )}

      {/* Markets Table */}
      {!showEmpty && !showError && (
        <div className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                <th className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 w-8">#</th>
                <th className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Asset</th>
                <th className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Type</th>
                <SortHeader label="Last Price" sortKeyProp="price" align="right" />
                <SortHeader label="24h Change" sortKeyProp="change24h" align="right" />
                <th className="text-center text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden lg:table-cell">7d</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden lg:table-cell">Bid</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden lg:table-cell">Ask</th>
                <SortHeader label="24h Volume" sortKeyProp="volume24h" align="right" />
                <SortHeader label="Available" sortKeyProp="available" align="right" />
                <th className="text-center text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 w-8">Verified</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 w-16">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset, idx) => {
                const availPct = Math.round((asset.availableUnits / asset.totalUnits) * 100);
                return (
                  <tr key={asset.id} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors cursor-pointer group" onClick={() => navigate(`/asset/${asset.id}`)}>
                    <td className="px-3 py-2 text-[0.625rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums">{idx + 1}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-[#f2f2f7] flex-shrink-0 overflow-hidden">
                          <img src={asset.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                          </div>
                          <span className="text-[0.5625rem] text-[#aeaeb2] truncate block max-w-[160px]">{asset.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-[0.5625rem] px-1 py-px rounded bg-[#f2f2f7] text-[#8e8e93]">{asset.type}</span>
                    </td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(asset.price)}</td>
                    <td className="px-3 py-2 text-right">
                      <span className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums inline-flex items-center gap-0.5 ${
                        asset.change24h > 0 ? "text-[#34c759]" : asset.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"
                      }`}>
                        {asset.change24h > 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-3 py-2 text-center hidden lg:table-cell">
                      <MiniSparkline data={asset.sparkline} positive={asset.change24h >= 0} />
                    </td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#34c759] font-[JetBrains_Mono,monospace] tabular-nums hidden lg:table-cell">{formatCurrency(asset.bid)}</td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#ff3b30] font-[JetBrains_Mono,monospace] tabular-nums hidden lg:table-cell">{formatCurrency(asset.ask)}</td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{formatCompact(asset.volume24h)}</td>
                    <td className="px-3 py-2 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <div className="w-10 h-1 bg-[#f2f2f7] rounded-full overflow-hidden">
                          <div className="h-full bg-[#34c759] rounded-full" style={{ width: `${availPct}%` }} />
                        </div>
                        <span className="text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums w-7 text-right">{availPct}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-center">
                      {asset.sellerVerified ? <CheckCircle size={11} className="text-[#34c759] mx-auto" /> : <span className="text-[0.5625rem] text-[#d4d4d8]">—</span>}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/asset/${asset.id}`); }}
                        className="text-[0.5625rem] text-white bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] px-2.5 py-0.5 rounded cursor-pointer transition-colors"
                      >
                        Trade
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}