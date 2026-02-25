import { useNavigate } from "react-router";
import { useViewMode } from "../ViewModeContext";
import { WireframeBox, WireframeButton, WireframeTable } from "../WireframeBox";
import { ASSETS, PORTFOLIO_HOLDINGS, TRANSACTIONS, formatCurrency } from "../mockData";
import { TrendingUp, TrendingDown, PackageOpen, AlertCircle, BarChart3, Wallet, DollarSign, PieChart, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";

export function Portfolio() {
  const { isWireframe } = useViewMode();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"positions" | "orders" | "transactions">("positions");
  const [showEmpty, setShowEmpty] = useState(false);
  const [showError, setShowError] = useState(false);

  const totalEquity = PORTFOLIO_HOLDINGS.reduce((s, h) => s + h.value, 0);
  const totalCost = PORTFOLIO_HOLDINGS.reduce((s, h) => s + h.avgEntry * h.units, 0);
  const totalPnl = PORTFOLIO_HOLDINGS.reduce((s, h) => s + h.pnl, 0);
  const totalPnlPct = ((totalPnl / totalCost) * 100).toFixed(2);
  const availableBalance = 12450.00;
  const marginUsed = totalCost;
  const dayPnl = 47.30;

  if (isWireframe) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-3 font-[Inter,sans-serif]">
        <h2 className="text-[#8e8e93] text-[0.75rem] uppercase tracking-wider">F. Portfolio — Trading Account</h2>
        <div className="grid grid-cols-5 gap-2">
          {["Total Equity", "Available Balance", "Margin Used", "Unrealized P&L", "Day P&L"].map((l) => (
            <WireframeBox key={l} label={l} className="h-14" dashed={false} />
          ))}
        </div>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <div className="flex gap-1 mb-2">{["Positions", "Order History", "Transactions"].map((t) => (<WireframeButton key={t} primary={t === "Positions"}>{t}</WireframeButton>))}</div>
            <WireframeTable
              headers={["Asset", "Units", "Avg Entry", "Mark", "Value", "P&L", "%", "Action"]}
              rows={PORTFOLIO_HOLDINGS.map((h) => {
                const a = ASSETS.find((x) => x.id === h.assetId)!;
                return [a.ticker, `${h.units}`, `$${h.avgEntry}`, `$${h.markPrice}`, `$${h.value}`, `+$${h.pnl}`, `+${((h.markPrice-h.avgEntry)/h.avgEntry*100).toFixed(1)}%`, "Trade"];
              })}
            />
          </div>
          <div className="col-span-2 space-y-2">
            <WireframeBox label="Allocation Breakdown" className="h-32" />
            <WireframeBox label="Recent Activity" className="h-20" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <WireframeBox label="Empty State" className="h-14"><p className="text-[0.55rem] text-[#aeaeb2] mt-1">No positions</p></WireframeBox>
          <WireframeBox label="Error State" className="h-14"><p className="text-[0.55rem] text-[#aeaeb2] mt-1">Retry</p></WireframeBox>
        </div>
      </div>
    );
  }

  // Allocation data
  const allocations = PORTFOLIO_HOLDINGS.map((h) => {
    const asset = ASSETS.find((a) => a.id === h.assetId)!;
    return { ticker: asset.ticker, name: asset.name, value: h.value, pct: ((h.value / totalEquity) * 100).toFixed(1) };
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-4 font-[Inter,sans-serif]">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <h1 className="text-[0.9375rem] text-[#1c1c1e]">Portfolio</h1>
          <span className="text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded font-[JetBrains_Mono,monospace]">Demo Account</span>
        </div>
        <div className="flex gap-1">
          <button onClick={() => setShowEmpty(!showEmpty)} className={`px-1.5 py-0.5 rounded text-[0.5625rem] border cursor-pointer transition-colors ${showEmpty ? "bg-amber-50 border-amber-200 text-amber-700" : "border-[#e8e8ec] text-[#c8c8cc] hover:text-[#8e8e93]"}`}>Empty</button>
          <button onClick={() => setShowError(!showError)} className={`px-1.5 py-0.5 rounded text-[0.5625rem] border cursor-pointer transition-colors ${showError ? "bg-red-50 border-red-200 text-red-700" : "border-[#e8e8ec] text-[#c8c8cc] hover:text-[#8e8e93]"}`}>Error</button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-3">
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-[#f2f2f7]">
          {[
            { label: "Total Equity", value: formatCurrency(totalEquity), icon: Wallet, color: "" },
            { label: "Available", value: formatCurrency(availableBalance), icon: DollarSign, color: "" },
            { label: "Margin Used", value: formatCurrency(marginUsed), icon: BarChart3, color: "" },
            { label: "Unrealized P&L", value: `${totalPnl >= 0 ? "+" : ""}${formatCurrency(totalPnl)}`, icon: totalPnl >= 0 ? TrendingUp : TrendingDown, color: totalPnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]", sub: `${totalPnlPct}%` },
            { label: "Day P&L", value: `+${formatCurrency(dayPnl)}`, icon: TrendingUp, color: "text-[#34c759]", sub: "+0.15%" },
          ].map((s, i) => (
            <div key={i} className="px-3 py-2.5">
              <div className="flex items-center gap-1 mb-0.5">
                <s.icon size={10} className={s.color || "text-[#c8c8cc]"} />
                <p className="text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider">{s.label}</p>
              </div>
              <p className={`text-[1rem] font-[JetBrains_Mono,monospace] tabular-nums tracking-tight ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
              {s.sub && <p className={`text-[0.5rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color}`}>{s.sub}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Tabs */}
          <div className="flex gap-px bg-[#eeeef0] rounded p-px w-fit mb-3">
            {(["positions", "orders", "transactions"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`px-3 py-1 rounded text-[0.6875rem] cursor-pointer transition-all ${tab === t ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>
                {t === "positions" ? `Positions (${PORTFOLIO_HOLDINGS.length})` : t === "orders" ? `Orders (${TRANSACTIONS.length})` : "Transactions"}
              </button>
            ))}
          </div>

          {/* Error */}
          {showError && (
            <div className="bg-white border border-[#ffcdd2] rounded p-5 text-center">
              <AlertCircle size={20} className="text-[#ff3b30] mx-auto mb-1" />
              <p className="text-[0.75rem] text-[#d32f2f] mb-0.5">Failed to load portfolio data</p>
              <p className="text-[0.5625rem] text-[#e57373] mb-2">Connection timeout. Check your network.</p>
              <button onClick={() => setShowError(false)} className="bg-[#ff3b30] hover:bg-[#e5352b] text-white px-3 py-1 rounded text-[0.625rem] cursor-pointer transition-colors">Retry</button>
            </div>
          )}

          {/* Empty */}
          {showEmpty && !showError && (
            <div className="bg-white border border-dashed border-[#d4d4d8] rounded p-8 text-center">
              <PackageOpen size={24} className="text-[#d4d4d8] mx-auto mb-2" />
              <p className="text-[0.75rem] text-[#636366] mb-0.5">No open positions</p>
              <p className="text-[0.625rem] text-[#aeaeb2] mb-3">Trade on the markets to open your first position.</p>
              <button onClick={() => navigate("/explore")} className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-3 py-1 rounded text-[0.625rem] cursor-pointer transition-colors">Go to Markets</button>
            </div>
          )}

          {/* Positions Table */}
          {!showEmpty && !showError && tab === "positions" && (
            <div className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                    {["Asset", "Units", "Avg Entry", "Mark Price", "Value", "P&L", "% Return", "Weight", ""].map((h) => (
                      <th key={h} className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 last:text-right">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PORTFOLIO_HOLDINGS.map((h) => {
                    const asset = ASSETS.find((a) => a.id === h.assetId)!;
                    const pnlPct = ((h.markPrice - h.avgEntry) / h.avgEntry * 100).toFixed(2);
                    const weight = ((h.value / totalEquity) * 100).toFixed(1);
                    return (
                      <tr key={h.assetId} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors group">
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded bg-[#f2f2f7] overflow-hidden flex-shrink-0">
                              <img src={asset.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1">
                                <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                                <CheckCircle size={8} className="text-[#34c759]" />
                              </div>
                              <span className="text-[0.5rem] text-[#aeaeb2]">{asset.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{h.units}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(h.avgEntry)}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(h.markPrice)}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(h.value)}</td>
                        <td className="px-3 py-2">
                          <span className={`text-[0.6875rem] font-[JetBrains_Mono,monospace] tabular-nums ${h.pnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                            {h.pnl >= 0 ? "+" : ""}{formatCurrency(h.pnl)}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums px-1 py-px rounded ${
                            Number(pnlPct) >= 0 ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"
                          }`}>
                            {Number(pnlPct) >= 0 ? "+" : ""}{pnlPct}%
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-1">
                            <div className="w-8 h-1 bg-[#f2f2f7] rounded-full overflow-hidden">
                              <div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${weight}%` }} />
                            </div>
                            <span className="text-[0.5rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{weight}%</span>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <button onClick={() => navigate(`/asset/${asset.id}`)} className="text-[0.5625rem] text-white bg-[#0f172a] hover:bg-[#1e293b] px-2 py-0.5 rounded cursor-pointer transition-colors opacity-0 group-hover:opacity-100">
                            Trade
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {/* Totals row */}
                  <tr className="bg-[#fafbfc] border-t border-[#eeeef0]">
                    <td className="px-3 py-1.5 text-[0.5625rem] text-[#8e8e93] uppercase tracking-wider" colSpan={4}>Total</td>
                    <td className="px-3 py-1.5 text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(totalEquity)}</td>
                    <td className="px-3 py-1.5">
                      <span className={`text-[0.625rem] font-[JetBrains_Mono,monospace] tabular-nums ${totalPnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                        {totalPnl >= 0 ? "+" : ""}{formatCurrency(totalPnl)}
                      </span>
                    </td>
                    <td className="px-3 py-1.5">
                      <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums px-1 py-px rounded ${Number(totalPnlPct) >= 0 ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>
                        {Number(totalPnlPct) >= 0 ? "+" : ""}{totalPnlPct}%
                      </span>
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Order History */}
          {!showEmpty && !showError && tab === "orders" && (
            <div className="bg-white border border-[#e8e8ec] rounded overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                    {["Date", "Time", "Asset", "Side", "Units", "Price", "Total", "Status"].map((h) => (
                      <th key={h} className="text-left text-[0.5625rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((tx) => {
                    const asset = ASSETS.find((a) => a.id === tx.assetId)!;
                    return (
                      <tr key={tx.id} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors">
                        <td className="px-3 py-2 text-[0.6875rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{tx.date}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums">{tx.time}</td>
                        <td className="px-3 py-2">
                          <span className="text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                          <span className="text-[0.5rem] text-[#aeaeb2] ml-1">{asset.name}</span>
                        </td>
                        <td className="px-3 py-2">
                          <span className={`text-[0.5625rem] px-1 py-px rounded ${tx.type === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>
                            {tx.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{tx.units}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.price)}</td>
                        <td className="px-3 py-2 text-[0.6875rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.total)}</td>
                        <td className="px-3 py-2">
                          <span className={`text-[0.5625rem] px-1 py-px rounded inline-flex items-center gap-0.5 ${
                            tx.status === "filled" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff9500] bg-[#ff9500]/8"
                          }`}>
                            {tx.status === "pending" && <Clock size={7} />}
                            {tx.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Transactions */}
          {!showEmpty && !showError && tab === "transactions" && (
            <div className="bg-white border border-dashed border-[#d4d4d8] rounded p-6 text-center">
              <DollarSign size={20} className="text-[#d4d4d8] mx-auto mb-1.5" />
              <p className="text-[0.75rem] text-[#8e8e93] mb-0.5">Deposit & Withdraw</p>
              <p className="text-[0.5625rem] text-[#c8c8cc]">Fiat deposits and withdrawals will appear here. Not available in demo.</p>
            </div>
          )}
        </div>

        {/* Right sidebar — Allocation + Activity */}
        <div className="lg:col-span-1 space-y-3">
          {/* Allocation Panel */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center gap-1 mb-2">
              <PieChart size={10} className="text-[#aeaeb2]" />
              <span className="text-[0.625rem] text-[#1c1c1e]">Allocation</span>
            </div>
            <div className="space-y-1.5">
              {allocations.map((a) => (
                <div key={a.ticker} className="flex items-center gap-2">
                  <div className="w-full flex-1">
                    <div className="flex justify-between text-[0.5625rem] mb-0.5">
                      <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{a.ticker}</span>
                      <span className="text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{a.pct}%</span>
                    </div>
                    <div className="w-full h-1 bg-[#f2f2f7] rounded-full overflow-hidden">
                      <div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${a.pct}%` }} />
                    </div>
                    <p className="text-[0.4375rem] text-[#c8c8cc] mt-0.5 font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(a.value)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center gap-1 mb-2">
              <Clock size={10} className="text-[#aeaeb2]" />
              <span className="text-[0.625rem] text-[#1c1c1e]">Recent Activity</span>
            </div>
            <div className="space-y-1.5">
              {TRANSACTIONS.slice(0, 4).map((tx) => {
                const asset = ASSETS.find((a) => a.id === tx.assetId)!;
                return (
                  <div key={tx.id} className="flex items-center justify-between py-1 border-b border-[#f5f5f7] last:border-b-0">
                    <div>
                      <div className="flex items-center gap-1">
                        <span className={`text-[0.4375rem] px-0.5 rounded ${tx.type === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>{tx.type.toUpperCase()}</span>
                        <span className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{asset.ticker}</span>
                      </div>
                      <span className="text-[0.4375rem] text-[#c8c8cc]">{tx.date} {tx.time}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.total)}</p>
                      <span className={`text-[0.4375rem] ${tx.status === "filled" ? "text-[#34c759]" : "text-[#ff9500]"}`}>{tx.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <span className="text-[0.625rem] text-[#1c1c1e] block mb-2">Quick Actions</span>
            <div className="space-y-1">
              <button onClick={() => navigate("/explore")} className="w-full text-left px-2 py-1.5 rounded text-[0.5625rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] cursor-pointer transition-colors flex items-center gap-1.5">
                <BarChart3 size={10} /> Browse Markets
              </button>
              <button onClick={() => navigate("/sell")} className="w-full text-left px-2 py-1.5 rounded text-[0.5625rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] cursor-pointer transition-colors flex items-center gap-1.5">
                <TrendingUp size={10} /> List an Asset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}