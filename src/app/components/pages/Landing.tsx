import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton, WireframeTable } from "../WireframeBox";
import { ArrowRight, Shield, DollarSign, CheckCircle, Activity, TrendingUp, TrendingDown, BarChart3, Users, Zap } from "lucide-react";
import { ASSETS, MARKET_STATS, formatCurrency, formatCompact } from "../mockData";

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 48;
  const h = 16;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className="flex-shrink-0">
      <polyline fill="none" stroke={positive ? "#34c759" : "#ff3b30"} strokeWidth="1.2" points={points} />
    </svg>
  );
}

export function Landing() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-4 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">A. Landing</h2>
        <WireframeBox label="Headline + Subtext (compact)" className="h-28">
          <div className="flex gap-2 mt-2">
            <WireframeButton primary onClick={() => navigate("/explore")}>Explore Markets →</WireframeButton>
            <WireframeButton onClick={() => navigate("/auth")}>Create Account</WireframeButton>
          </div>
        </WireframeBox>
        <div className="grid grid-cols-4 gap-2">
          {["24h Volume", "Markets", "Active Orders", "Top Gainer"].map((l) => (
            <WireframeBox key={l} label={l} className="h-12" dashed={false} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Verified Sellers", "Transparent Fees", "Escrow Settlement"].map((l) => (
            <WireframeBox key={l} label={l} className="h-10" dashed={false} />
          ))}
        </div>
        <WireframeTable
          headers={["Asset", "Ticker", "Price", "24h Chg", "Bid", "Ask", "Volume", "Action"]}
          rows={ASSETS.slice(0, 5).map((a) => [a.name.slice(0, 18), a.ticker, `$${a.price}`, `${a.change24h}%`, `$${a.bid}`, `$${a.ask}`, formatCompact(a.volume24h), "Trade"])}
        />
        <WireframeBox label="CTA — Get Started / View Markets" className="h-14" />
      </div>
    );
  }

  return (
    <div className="font-[Inter,sans-serif]">
      {/* Hero — compact */}
      <section className="bg-white border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-10 lg:py-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1 bg-[#f2f2f7] rounded px-2 py-0.5 text-[0.6875rem] text-[#636366] mb-3">
              <Activity size={10} />
              Fractional Asset Exchange
            </div>
            <h1 className="text-[1.75rem] lg:text-[2.125rem] text-[#1c1c1e] tracking-tight leading-[1.15]">
              Trade fractional shares<br />of real-world assets.
            </h1>
            <p className="text-[#8e8e93] text-[0.875rem] mt-2 max-w-md leading-relaxed">
              Buy and sell fractions of gold, watches, art, real estate, and more. Start from $10. Fiat settlement enabled.
            </p>
            <div className="flex gap-2 mt-5">
              <button onClick={() => navigate("/explore")} className="bg-[#0f172a] text-white px-4 py-2 rounded text-[0.75rem] flex items-center gap-1.5 hover:bg-[#1e293b] active:bg-[#0c1220] transition-colors cursor-pointer shadow-sm">
                Explore Markets <ArrowRight size={12} />
              </button>
              <button onClick={() => navigate("/auth")} className="border border-[#d4d4d8] text-[#3a3a3c] px-4 py-2 rounded text-[0.75rem] hover:bg-[#f2f2f7] hover:border-[#c8c8cc] active:bg-[#e8e8ec] transition-colors cursor-pointer">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Market Overview Stats */}
      <section className="bg-white border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#f2f2f7]">
            {[
              { label: "24h Volume", value: formatCompact(MARKET_STATS.totalVolume24h), icon: BarChart3 },
              { label: "Active Markets", value: `${MARKET_STATS.totalMarkets} assets`, icon: Activity },
              { label: "Open Orders", value: formatNumber(MARKET_STATS.activeOrders), icon: Zap },
              { label: "Top Gainer", value: `${MARKET_STATS.topGainer} +${MARKET_STATS.topGainerPct}%`, icon: TrendingUp, highlight: true },
            ].map((stat, i) => (
              <div key={i} className="px-4 py-3 flex items-center gap-2.5">
                <stat.icon size={14} className={stat.highlight ? "text-[#34c759]" : "text-[#c8c8cc]"} />
                <div>
                  <p className="text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider">{stat.label}</p>
                  <p className={`text-[0.8125rem] font-[JetBrains_Mono,monospace] tabular-nums ${stat.highlight ? "text-[#34c759]" : "text-[#1c1c1e]"}`}>{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-[#fafbfc] border-b border-[#e8e8ec]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-2.5">
          <div className="flex items-center gap-6">
            {[
              { icon: CheckCircle, text: "KYC-verified sellers", color: "text-[#34c759]" },
              { icon: DollarSign, text: "1.5% platform + 0.5% escrow", color: "text-[#aeaeb2]" },
              { icon: Shield, text: "Escrow-protected settlement", color: "text-[#aeaeb2]" },
              { icon: Users, text: `${MARKET_STATS.totalVerified}/${MARKET_STATS.totalMarkets} verified`, color: "text-[#aeaeb2]" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1 text-[0.6875rem] text-[#8e8e93]">
                <item.icon size={11} className={item.color} />
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets Table */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 py-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-[0.875rem] text-[#1c1c1e]">Top Markets</h2>
            <span className="text-[0.5625rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded">{ASSETS.length} assets</span>
          </div>
          <button onClick={() => navigate("/explore")} className="text-[0.6875rem] text-[#636366] hover:text-[#1c1c1e] flex items-center gap-1 cursor-pointer transition-colors">
            View all markets <ArrowRight size={10} />
          </button>
        </div>
        <div className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                <th className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 w-8">#</th>
                <th className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Asset</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Last Price</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">24h Change</th>
                <th className="text-center text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden lg:table-cell">7d</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Bid</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">Ask</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden md:table-cell">24h Volume</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 hidden lg:table-cell">Available</th>
                <th className="text-right text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 w-16"></th>
              </tr>
            </thead>
            <tbody>
              {ASSETS.map((asset, idx) => {
                const availPct = Math.round((asset.availableUnits / asset.totalUnits) * 100);
                return (
                  <tr key={asset.id} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors cursor-pointer group" onClick={() => navigate(`/asset/${asset.id}`)}>
                    <td className="px-3 py-2 text-[0.6875rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums">{idx + 1}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-[#f2f2f7] flex-shrink-0 overflow-hidden">
                          <img src={asset.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                            {asset.sellerVerified && <CheckCircle size={9} className="text-[#34c759] flex-shrink-0" />}
                          </div>
                          <span className="text-[0.5625rem] text-[#aeaeb2] truncate block max-w-[180px]">{asset.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(asset.price)}</td>
                    <td className="px-3 py-2 text-right">
                      <span className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums inline-flex items-center gap-0.5 ${
                        asset.change24h > 0 ? "text-[#34c759]" : asset.change24h < 0 ? "text-[#ff3b30]" : "text-[#aeaeb2]"
                      }`}>
                        {asset.change24h > 0 ? <TrendingUp size={9} /> : asset.change24h < 0 ? <TrendingDown size={9} /> : null}
                        {asset.change24h > 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-3 py-2 text-center hidden lg:table-cell">
                      <MiniSparkline data={asset.sparkline} positive={asset.change24h >= 0} />
                    </td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#34c759] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(asset.bid)}</td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#ff3b30] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(asset.ask)}</td>
                    <td className="px-3 py-2 text-right text-[0.6875rem] text-[#636366] font-[JetBrains_Mono,monospace] tabular-nums hidden md:table-cell">{formatCompact(asset.volume24h)}</td>
                    <td className="px-3 py-2 text-right hidden lg:table-cell">
                      <div className="flex items-center justify-end gap-1.5">
                        <div className="w-10 h-1 bg-[#f2f2f7] rounded-full overflow-hidden">
                          <div className="h-full bg-[#34c759] rounded-full" style={{ width: `${availPct}%` }} />
                        </div>
                        <span className="text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums w-7 text-right">{availPct}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/asset/${asset.id}`); }}
                        className="text-[0.625rem] text-white bg-[#0f172a] hover:bg-[#1e293b] active:bg-[#0c1220] px-2.5 py-1 rounded cursor-pointer transition-colors opacity-0 group-hover:opacity-100"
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
      </section>

      {/* Bottom CTA */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-6 pb-6">
        <div className="bg-[#0f172a] rounded px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div>
            <h3 className="text-white text-[0.9375rem]">Start trading fractional assets</h3>
            <p className="text-[#636366] text-[0.75rem] mt-0.5">Free account. No minimum deposit. Instant access to all markets.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate("/auth")} className="bg-white text-[#0f172a] px-4 py-1.5 rounded text-[0.75rem] hover:bg-[#f2f2f7] active:bg-[#e8e8ec] cursor-pointer transition-colors">
              Get Started
            </button>
            <button onClick={() => navigate("/explore")} className="border border-white/20 text-white/80 px-4 py-1.5 rounded text-[0.75rem] hover:bg-white/10 hover:text-white cursor-pointer transition-colors">
              View Markets
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function formatNumber(n: number) {
  return n.toLocaleString();
}
