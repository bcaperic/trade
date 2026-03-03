import { useNavigate } from "react-router";
import { CARDS, MARKET_STATS, formatCurrency, formatCompact } from "../mockData";
import { ArrowRight, Shield, Layers, Package, DollarSign, TrendingUp, TrendingDown, BarChart3, Users, CheckCircle, Zap } from "lucide-react";

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const min = Math.min(...data); const max = Math.max(...data); const range = max - min || 1;
  const w = 52; const h = 18;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h} className="flex-shrink-0"><polyline fill="none" stroke={positive ? "#34c759" : "#ff3b30"} strokeWidth="1.2" points={points} /></svg>;
}

export function Landing() {
  const navigate = useNavigate();

  // Sort by volume for "trending"
  const trending = [...CARDS].sort((a, b) => b.volume24h - a.volume24h);
  // Hot 4 for hero feature
  const featured = trending.slice(0, 4);

  return (
    <div className="font-[Inter,sans-serif] pb-16 md:pb-0">
      {/* Hero */}
      <section className="bg-white border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-8 sm:py-10 lg:py-14">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <div className="max-w-lg flex-shrink-0">
              <div className="inline-flex items-center gap-1 bg-[#f2f2f7] rounded px-2 py-0.5 text-[0.6875rem] sm:text-[0.625rem] text-[#636366] mb-3">
                <Layers size={10} /> Fractional Ownership Exchange
              </div>
              <h1 className="text-[1.5rem] sm:text-[1.75rem] lg:text-[2.25rem] text-[#1c1c1e] tracking-tight leading-[1.15]">
                Own Fractions.<br />Redeem the Real Thing.
              </h1>
              <p className="text-[#8e8e93] text-[0.8125rem] sm:text-[0.875rem] mt-2.5 sm:mt-2 max-w-md leading-relaxed">
                Buy and sell fractional shares of authenticated collectibles. Own 100% to redeem the physical item from our vault. Instant trades, no counterparty needed.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 mt-5">
                <button onClick={() => navigate("/markets")} className="bg-[#0f172a] text-white px-5 py-3 sm:py-2 rounded text-[0.8125rem] sm:text-[0.75rem] flex items-center justify-center gap-1.5 hover:bg-[#1e293b] active:bg-[#0c1220] transition-colors cursor-pointer shadow-sm">
                  Explore Markets <ArrowRight size={14} />
                </button>
                <button onClick={() => navigate("/trust")} className="border border-[#d4d4d8] text-[#3a3a3c] px-5 py-3 sm:py-2 rounded text-[0.8125rem] sm:text-[0.75rem] hover:bg-[#f2f2f7] active:bg-[#e8e8ec] transition-colors cursor-pointer">
                  How Redemption Works
                </button>
              </div>
            </div>

            {/* Featured cards grid in hero — desktop */}
            <div className="hidden lg:grid grid-cols-2 gap-3 flex-1 max-w-lg">
              {featured.map((card) => (
                <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="bg-[#f9f9fb] border border-[#e8e8ec] rounded overflow-hidden text-left cursor-pointer hover:border-[#d4d4d8] hover:shadow-sm transition-all group">
                  <div className="relative aspect-[4/3] bg-[#f2f2f7] overflow-hidden">
                    <img src={card.image} alt={card.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-1.5 left-1.5 bg-black/70 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.5625rem] font-[JetBrains_Mono,monospace]">{card.grade}</div>
                    <div className="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</div>
                  </div>
                  <div className="p-2.5">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                      {card.verified && <CheckCircle size={8} className="text-[#34c759]" />}
                    </div>
                    <p className="text-[0.5rem] text-[#8e8e93] truncate">{card.player} · {card.set}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Market Stats */}
      <section className="bg-white border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#f2f2f7]">
            {[
              { label: "24h Volume", value: formatCompact(MARKET_STATS.totalVolume24h), icon: BarChart3 },
              { label: "Vaulted Items", value: `${MARKET_STATS.totalCards} listed`, icon: Package },
              { label: "Active Traders", value: MARKET_STATS.activeTraders.toLocaleString(), icon: Users },
              { label: "Top Mover", value: `${MARKET_STATS.topGainer} +${MARKET_STATS.topGainerPct}%`, icon: TrendingUp, color: "text-[#34c759]" },
            ].map((s, i) => (
              <div key={i} className="px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2.5">
                <s.icon size={14} className={s.color || "text-[#c8c8cc]"} />
                <div>
                  <p className="text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider">{s.label}</p>
                  <p className={`text-[0.75rem] sm:text-[0.8125rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-[#fafbfc] border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-2.5">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto">
            {[
              { icon: Shield, text: "Certified vault custody", color: "text-[#34c759]" },
              { icon: DollarSign, text: "0.5% trading fee", color: "text-[#aeaeb2]" },
              { icon: Package, text: "Redeem at 100/100 shares", color: "text-[#aeaeb2]" },
              { icon: Zap, text: "Instant AMM liquidity", color: "text-[#aeaeb2]" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1 text-[0.625rem] text-[#8e8e93] flex-shrink-0">
                <item.icon size={11} className={item.color} /> {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Items — Big Visual Grid */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-[0.9375rem] sm:text-[1rem] text-[#1c1c1e]">Trending</h2>
            <span className="text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded">{CARDS.length} listed</span>
          </div>
          <button onClick={() => navigate("/markets")} className="text-[0.6875rem] sm:text-[0.625rem] text-[#636366] hover:text-[#1c1c1e] flex items-center gap-1 cursor-pointer transition-colors">
            All markets <ArrowRight size={10} />
          </button>
        </div>

        {/* Mobile: Rich card list */}
        <div className="sm:hidden space-y-3">
          {trending.slice(0, 8).map((card) => (
            <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="w-full bg-white border border-[#e8e8ec] rounded overflow-hidden text-left cursor-pointer active:bg-[#fafbfc] transition-colors">
              {/* Card image with overlays */}
              <div className="relative">
                <div className="aspect-[16/10] bg-[#f2f2f7] overflow-hidden">
                  <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[0.6875rem] font-[JetBrains_Mono,monospace]">
                  {card.grade}
                </div>
                <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[0.5625rem] backdrop-blur-sm ${card.category === "Sports" ? "bg-blue-500/80 text-white" : "bg-yellow-500/80 text-white"}`}>
                  {card.category}{card.sport ? ` · ${card.sport}` : ""}
                </div>
                {card.verified && (
                  <div className="absolute bottom-2 left-2 bg-[#34c759]/90 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.5rem] flex items-center gap-0.5">
                    <CheckCircle size={8} /> Vault Verified
                  </div>
                )}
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
                    <p className="text-[0.625rem] text-[#aeaeb2] mt-0.5">{card.player} · {card.grader} Cert #{card.certNumber.split("-")[1]}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-[0.8125rem] font-[JetBrains_Mono,monospace] tabular-nums ${card.change24h > 0 ? "text-[#34c759]" : card.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                      {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                    </p>
                    <p className="text-[0.5rem] text-[#c8c8cc]">24h</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2 border-t border-[#f2f2f7]">
                  <div>
                    <span className="text-[0.4375rem] text-[#aeaeb2] uppercase block">Total Value</span>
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

        {/* Desktop: Big visual card grid */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {trending.slice(0, 8).map((card) => (
            <button key={card.id} onClick={() => navigate(`/card/${card.id}`)} className="bg-white border border-[#e8e8ec] rounded overflow-hidden text-left cursor-pointer hover:border-[#d4d4d8] hover:shadow-md transition-all group">
              {/* Image */}
              <div className="relative">
                <div className="aspect-[4/3] bg-[#f2f2f7] overflow-hidden">
                  <img src={card.image} alt={card.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.5625rem] font-[JetBrains_Mono,monospace]">
                  {card.grade}
                </div>
                <div className={`absolute top-2 right-2 px-1.5 py-0.5 rounded text-[0.5rem] backdrop-blur-sm ${card.category === "Sports" ? "bg-blue-500/80 text-white" : "bg-yellow-500/80 text-white"}`}>
                  {card.category}
                </div>
                {card.verified && (
                  <div className="absolute bottom-2 left-2 bg-[#34c759]/90 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[0.4375rem] flex items-center gap-0.5">
                    <CheckCircle size={7} /> Verified
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded">
                  <span className="text-[0.8125rem] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(card.price)}</span>
                  <span className="text-[0.4375rem] text-white/60 ml-0.5">/share</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-3">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                    <span className="text-[0.4375rem] text-[#aeaeb2] bg-[#f2f2f7] px-1 py-px rounded font-[JetBrains_Mono,monospace]">{card.year}</span>
                  </div>
                  <span className={`text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums flex items-center gap-0.5 ${card.change24h > 0 ? "text-[#34c759]" : card.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"}`}>
                    {card.change24h > 0 ? <TrendingUp size={8} /> : card.change24h < 0 ? <TrendingDown size={8} /> : null}
                    {card.change24h > 0 ? "+" : ""}{card.change24h.toFixed(2)}%
                  </span>
                </div>
                <p className="text-[0.5625rem] text-[#3a3a3c] leading-snug truncate">{card.name}</p>
                <p className="text-[0.4375rem] text-[#aeaeb2] truncate mt-0.5">{card.player} · {card.set}</p>
                {/* Stats row */}
                <div className="flex items-center gap-2.5 mt-2 pt-2 border-t border-[#f5f5f7]">
                  <div>
                    <span className="text-[0.375rem] text-[#c8c8cc] uppercase block">Vol</span>
                    <span className="text-[0.5625rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{formatCompact(card.volume24h)}</span>
                  </div>
                  <div>
                    <span className="text-[0.375rem] text-[#c8c8cc] uppercase block">Avail</span>
                    <span className="text-[0.5625rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums">{card.availableShares}/100</span>
                  </div>
                  <div className="ml-auto">
                    <MiniSparkline data={card.sparkline} positive={card.change24h >= 0} />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-5">
          <button onClick={() => navigate("/markets")} className="text-[0.6875rem] text-[#636366] hover:text-[#1c1c1e] flex items-center gap-1 cursor-pointer transition-colors mx-auto border border-[#e8e8ec] rounded px-4 py-2 hover:bg-white">
            View all {CARDS.length} listings <ArrowRight size={12} />
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 pb-6">
        <div className="bg-[#0f172a] rounded px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-white text-[1rem] sm:text-[0.9375rem]">Own fractions, redeem the real thing</h3>
            <p className="text-[#636366] text-[0.75rem] sm:text-[0.6875rem] mt-0.5">Start trading fractional shares of authenticated collectibles. Collect 100/100 shares to redeem the physical item.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button onClick={() => navigate("/auth")} className="flex-1 sm:flex-initial bg-white text-[#0f172a] px-4 py-2.5 sm:py-1.5 rounded text-[0.75rem] sm:text-[0.6875rem] hover:bg-[#f2f2f7] cursor-pointer transition-colors">Get Started</button>
            <button onClick={() => navigate("/markets")} className="flex-1 sm:flex-initial border border-white/20 text-white/80 px-4 py-2.5 sm:py-1.5 rounded text-[0.75rem] sm:text-[0.6875rem] hover:bg-white/10 hover:text-white cursor-pointer transition-colors">View Markets</button>
          </div>
        </div>
      </section>
    </div>
  );
}
