import { useNavigate } from "react-router";
import { CARDS, CATEGORIES, GRADES, SPORTS, MARKET_STATS, formatCurrency, formatCompact } from "../mockData";
import { Search, ArrowUpDown, CheckCircle, TrendingUp, TrendingDown, BarChart3, Users, Package, Filter, X } from "lucide-react";
import { useState, useMemo } from "react";

type SortKey = "price" | "change24h" | "volume24h" | "liquidity";
type SortDir = "asc" | "desc";

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const min = Math.min(...data); const max = Math.max(...data); const range = max - min || 1;
  const w = 52; const h = 16;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h} className="flex-shrink-0"><polyline fill="none" stroke={positive ? "#34c759" : "#ff3b30"} strokeWidth="1.2" points={pts} /></svg>;
}

export function Markets() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [grade, setGrade] = useState<string>("All Grades");
  const [sport, setSport] = useState<string>("All");
  const [vaultedOnly, setVaultedOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("volume24h");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = CARDS.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.ticker.toLowerCase().includes(search.toLowerCase()) || c.player.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || c.category === category;
      const matchGrade = grade === "All Grades" || c.grade === grade;
      const matchSport = sport === "All" || c.sport === sport;
      const matchVault = !vaultedOnly || c.verified;
      return matchSearch && matchCat && matchGrade && matchSport && matchVault;
    });
    list.sort((a, b) => {
      const va = a[sortKey]; const vb = b[sortKey];
      return sortDir === "asc" ? va - vb : vb - va;
    });
    return list;
  }, [search, category, grade, sport, vaultedOnly, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortTh = ({ label, k, align = "right" }: { label: string; k: SortKey; align?: string }) => (
    <th className={`text-${align} text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 cursor-pointer hover:text-[#636366] transition-colors select-none`} onClick={() => toggleSort(k)}>
      <div className={`flex items-center gap-0.5 ${align === "right" ? "justify-end" : ""}`}>{label}<ArrowUpDown size={7} className={sortKey === k ? "text-[#1c1c1e]" : "opacity-20"} /></div>
    </th>
  );

  const activeFilterCount = [category !== "All", grade !== "All Grades", sport !== "All", vaultedOnly].filter(Boolean).length;

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 py-4 pb-20 md:pb-4 font-[Inter,sans-serif]">
      {/* Stats Bar */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-4 overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 divide-x divide-[#f2f2f7]">
          {[
            { label: "24h Volume", value: formatCompact(MARKET_STATS.totalVolume24h), icon: BarChart3 },
            { label: "Cards Listed", value: `${MARKET_STATS.totalCards}`, icon: Package },
            { label: "Traders", value: `${MARKET_STATS.activeTraders.toLocaleString()}`, icon: Users },
            { label: "Top Gainer", value: `${MARKET_STATS.topGainer} +${MARKET_STATS.topGainerPct}%`, color: "text-[#34c759]", icon: TrendingUp },
            { label: "Top Loser", value: `${MARKET_STATS.topLoser} ${MARKET_STATS.topLoserPct}%`, color: "text-[#ff3b30]", icon: TrendingDown },
          ].map((s, i) => (
            <div key={i} className={`px-3 py-2.5 sm:py-2 flex items-center gap-2 ${i >= 3 ? "hidden sm:flex" : ""}`}>
              {s.icon && <s.icon size={12} className={s.color || "text-[#c8c8cc]"} />}
              <div>
                <p className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider leading-tight">{s.label}</p>
                <p className={`text-[0.75rem] sm:text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-2 mb-3">
        {/* Search + Filter Toggle (mobile) */}
        <div className="flex gap-2">
          <div className="flex-1 flex items-center bg-white border border-[#e8e8ec] rounded px-3 py-2 sm:py-1.5 gap-2 focus-within:border-[#0f172a] focus-within:shadow-sm transition-all">
            <Search size={14} className="text-[#c8c8cc] flex-shrink-0" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by card, player, or ticker..." className="bg-transparent text-[0.8125rem] sm:text-[0.6875rem] outline-none w-full text-[#1c1c1e] placeholder:text-[#c8c8cc]" />
            {search && <button onClick={() => setSearch("")} className="text-[#aeaeb2] hover:text-[#636366] cursor-pointer"><X size={14} /></button>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`sm:hidden flex items-center gap-1 px-3 py-2 rounded border cursor-pointer transition-colors ${showFilters ? "bg-[#0f172a] text-white border-[#0f172a]" : "bg-white border-[#e8e8ec] text-[#636366]"}`}>
            <Filter size={14} />
            {activeFilterCount > 0 && <span className="text-[0.5rem] bg-[#ff3b30] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center">{activeFilterCount}</span>}
          </button>
        </div>

        {/* Filters Row */}
        <div className={`flex gap-1.5 flex-wrap ${showFilters ? "" : "hidden sm:flex"}`}>
          <div className="flex gap-px bg-[#eeeef0] rounded p-px">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`px-3 sm:px-2.5 py-1.5 sm:py-1 rounded text-[0.6875rem] sm:text-[0.5625rem] cursor-pointer transition-all ${category === c ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>{c}</button>
            ))}
          </div>
          <select value={grade} onChange={(e) => setGrade(e.target.value)} className="bg-white border border-[#e8e8ec] rounded px-2.5 py-1.5 sm:py-1 text-[0.6875rem] sm:text-[0.5625rem] text-[#636366] outline-none cursor-pointer focus:border-[#0f172a]">
            {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          {category === "Sports" && (
            <select value={sport} onChange={(e) => setSport(e.target.value)} className="bg-white border border-[#e8e8ec] rounded px-2.5 py-1.5 sm:py-1 text-[0.6875rem] sm:text-[0.5625rem] text-[#636366] outline-none cursor-pointer focus:border-[#0f172a]">
              {SPORTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          )}
          <button onClick={() => setVaultedOnly(!vaultedOnly)} className={`px-2.5 py-1.5 sm:py-1 rounded text-[0.6875rem] sm:text-[0.5625rem] border cursor-pointer transition-all flex items-center gap-1 ${vaultedOnly ? "bg-[#34c759]/8 border-[#34c759]/30 text-[#34c759]" : "border-[#e8e8ec] text-[#aeaeb2] hover:text-[#636366]"}`}>
            <CheckCircle size={10} /> Vaulted
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-[0.625rem] sm:text-[0.5625rem] text-[#aeaeb2]">{filtered.length} cards</span>
      </div>

      {/* Mobile Card List — rich card view */}
      <div className="sm:hidden space-y-2.5">
        {filtered.map((card) => (
          <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="w-full bg-white border border-[#e8e8ec] rounded overflow-hidden text-left cursor-pointer active:bg-[#fafbfc] transition-colors">
            {/* Card image + overlay info */}
            <div className="relative">
              <div className="aspect-[16/9] bg-[#f2f2f7] overflow-hidden">
                <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
              </div>
              {/* Grade badge */}
              <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[0.6875rem] font-[JetBrains_Mono,monospace]">
                {card.grade}
              </div>
              {/* Category badge */}
              <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[0.5625rem] backdrop-blur-sm ${card.category === "Sports" ? "bg-blue-500/80 text-white" : "bg-yellow-500/80 text-white"}`}>
                {card.category}{card.sport ? ` · ${card.sport}` : ""}
              </div>
              {/* Verified badge */}
              {card.verified && (
                <div className="absolute bottom-2 left-2 bg-[#34c759]/90 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.5rem] flex items-center gap-0.5">
                  <CheckCircle size={8} /> Vault Verified
                </div>
              )}
              {/* Price overlay */}
              <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded">
                <span className="text-[0.9375rem] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</span>
                <span className="text-[0.5rem] text-white/60 ml-1">/share</span>
              </div>
            </div>
            {/* Card details */}
            <div className="p-3">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[0.8125rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                    <span className="text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1 py-px rounded font-[JetBrains_Mono,monospace]">{card.year}</span>
                  </div>
                  <p className="text-[0.75rem] text-[#3a3a3c] leading-snug">{card.name}</p>
                  <p className="text-[0.625rem] text-[#aeaeb2] mt-0.5">{card.player} · {card.set} · {card.grader} Cert #{card.certNumber.split("-")[1]}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-[0.8125rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h > 0 ? "text-[#34c759]" : card.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                    {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                  </p>
                  <p className="text-[0.5rem] text-[#c8c8cc]">24h</p>
                </div>
              </div>
              {/* Stats row */}
              <div className="flex items-center gap-3 pt-2 border-t border-[#f2f2f7]">
                <div>
                  <span className="text-[0.4375rem] text-[#aeaeb2] uppercase block">Card Value</span>
                  <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price * 100)}</span>
                </div>
                <div>
                  <span className="text-[0.4375rem] text-[#aeaeb2] uppercase block">24h Vol</span>
                  <span className="text-[0.6875rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{formatCompact(card.volume24h)}</span>
                </div>
                <div>
                  <span className="text-[0.4375rem] text-[#aeaeb2] uppercase block">Available</span>
                  <span className="text-[0.6875rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{card.availableShares}/100</span>
                </div>
                <div className="ml-auto">
                  <MiniSparkline data={card.sparkline} positive={card.change24h >= 0} />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Desktop Table — enhanced */}
      <div className="hidden sm:block bg-white border border-[#e8e8ec] rounded overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
              <th className="text-left text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2 w-8">#</th>
              <th className="text-left text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2">Card</th>
              <th className="text-left text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2">Grade</th>
              <SortTh label="Share Price" k="price" />
              <SortTh label="24h Change" k="change24h" />
              <th className="text-center text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2 hidden lg:table-cell">7d</th>
              <SortTh label="24h Volume" k="volume24h" />
              <SortTh label="Liquidity" k="liquidity" />
              <th className="text-right text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2 hidden lg:table-cell">Avail.</th>
              <th className="text-center text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-2 w-8"></th>
              <th className="w-20"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((card, idx) => (
              <tr key={card.id} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors cursor-pointer group" onClick={() => navigate(`/card/${card.id}`)}>
                <td className="px-3 py-2.5 text-[0.5625rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums align-middle">{idx + 1}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-14 rounded bg-[#f2f2f7] flex-shrink-0 overflow-hidden shadow-sm">
                      <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                        <span className={`text-[0.4375rem] px-1 py-px rounded ${card.category === "Sports" ? "bg-blue-50 text-blue-600" : "bg-yellow-50 text-yellow-700"}`}>{card.category}{card.sport ? ` · ${card.sport}` : ""}</span>
                      </div>
                      <p className="text-[0.5625rem] text-[#3a3a3c] truncate max-w-[280px] leading-snug">{card.name}</p>
                      <p className="text-[0.4375rem] text-[#aeaeb2] truncate max-w-[280px]">{card.player} · {card.set} · {card.grader} #{card.certNumber.split("-")[1]}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 align-middle"><span className="text-[0.5625rem] px-1.5 py-0.5 rounded bg-[#f2f2f7] text-[#636366] font-[JetBrains_Mono,monospace]">{card.grade}</span></td>
                <td className="px-3 py-2.5 text-right align-middle">
                  <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</span>
                  <span className="text-[0.375rem] text-[#c8c8cc] block">Card: {formatCurrency(card.price * 100)}</span>
                </td>
                <td className="px-3 py-2.5 text-right align-middle">
                  <span className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h > 0 ? "text-[#34c759]" : card.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                    {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                  </span>
                </td>
                <td className="px-3 py-2.5 text-center hidden lg:table-cell align-middle"><MiniSparkline data={card.sparkline} positive={card.change24h >= 0} /></td>
                <td className="px-3 py-2.5 text-right align-middle text-[0.6875rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{formatCompact(card.volume24h)}</td>
                <td className="px-3 py-2.5 text-right align-middle text-[0.6875rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{formatCompact(card.liquidity)}</td>
                <td className="px-3 py-2.5 text-right hidden lg:table-cell align-middle">
                  <div className="flex items-center justify-end gap-1">
                    <div className="w-10 h-1.5 bg-[#f2f2f7] rounded-full overflow-hidden"><div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${100 - card.availableShares}%` }} /></div>
                    <span className="text-[0.5rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{card.availableShares}/100</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-center align-middle">{card.verified ? <CheckCircle size={10} className="text-[#34c759] mx-auto" /> : <span className="text-[0.5rem] text-[#d4d4d8]">—</span>}</td>
                <td className="px-3 py-2.5 text-right align-middle">
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/card/${card.id}`); }} className="text-[0.5625rem] text-white bg-[#0f172a] hover:bg-[#1e293b] px-3 py-1 rounded cursor-pointer transition-colors">Trade</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}