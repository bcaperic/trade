import { useNavigate } from "react-router";
import { CARDS, INITIAL_HOLDINGS, TRADE_HISTORY, formatCurrency } from "../mockData";
import { TrendingUp, TrendingDown, Wallet, DollarSign, BarChart3, PieChart, Clock, Package, CheckCircle, Star } from "lucide-react";
import { useState } from "react";

export function Portfolio() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"positions" | "orders">("positions");

  const holdings = INITIAL_HOLDINGS;
  const totalEquity = holdings.reduce((s, h) => s + h.markPrice * h.sharesOwned, 0);
  const totalCost = holdings.reduce((s, h) => s + h.avgEntry * h.sharesOwned, 0);
  const totalPnl = totalEquity - totalCost;
  const totalPnlPct = ((totalPnl / totalCost) * 100).toFixed(2);
  const availableCash = 8420.00;

  const redeemable = holdings.filter((h) => h.sharesOwned >= 100);
  const inProgress = holdings.filter((h) => h.sharesOwned < 100);

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 py-4 pb-20 md:pb-4 font-[Inter,sans-serif]">
      <div className="flex items-center gap-2 mb-3">
        <h1 className="text-[1rem] sm:text-[0.875rem] text-[#1c1c1e]">Portfolio</h1>
        <span className="text-[0.5rem] text-[#aeaeb2] bg-[#f2f2f7] px-1.5 py-0.5 rounded font-[JetBrains_Mono,monospace]">Demo</span>
      </div>

      {/* Summary Stats */}
      <div className="bg-white border border-[#e8e8ec] rounded mb-3 overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#f2f2f7]">
          {[
            { label: "Total Equity", value: formatCurrency(totalEquity), icon: Wallet },
            { label: "Available Cash", value: formatCurrency(availableCash), icon: DollarSign },
            { label: "Unrealized P&L", value: `${totalPnl >= 0 ? "+" : ""}${formatCurrency(totalPnl)}`, icon: totalPnl >= 0 ? TrendingUp : TrendingDown, color: totalPnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]", sub: `${totalPnlPct}%` },
            { label: "Cards Held", value: `${holdings.length}`, icon: BarChart3, sub: `${redeemable.length} redeemable` },
          ].map((s, i) => (
            <div key={i} className="px-3 py-3 sm:py-2.5">
              <div className="flex items-center gap-1 mb-0.5">
                <s.icon size={10} className={s.color || "text-[#c8c8cc]"} />
                <p className="text-[0.5rem] sm:text-[0.4375rem] text-[#aeaeb2] uppercase tracking-wider">{s.label}</p>
              </div>
              <p className={`text-[1rem] sm:text-[0.9375rem] font-[JetBrains_Mono,monospace] tabular-nums tracking-tight ${s.color || "text-[#1c1c1e]"}`}>{s.value}</p>
              {s.sub && <p className={`text-[0.5rem] sm:text-[0.4375rem] font-[JetBrains_Mono,monospace] tabular-nums ${s.color || "text-[#aeaeb2]"}`}>{s.sub}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Redeemable Section */}
      {redeemable.length > 0 && (
        <div className="bg-[#34c759]/5 border border-[#34c759]/20 rounded p-3 mb-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Star size={12} className="text-[#34c759]" />
            <span className="text-[0.75rem] sm:text-[0.625rem] text-[#34c759]">Redeemable — 100/100 shares</span>
          </div>
          <div className="space-y-2">
            {redeemable.map((h) => {
              const card = CARDS.find((c) => c.id === h.cardId)!;
              const value = h.markPrice * h.sharesOwned;
              return (
                <div key={h.cardId} className="flex items-center gap-3 bg-white rounded p-3 sm:p-2.5 border border-[#34c759]/10">
                  <div className="w-10 h-10 sm:w-8 sm:h-8 rounded bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[0.75rem] sm:text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                      <span className="text-[0.4375rem] text-[#34c759] bg-[#34c759]/8 px-1 py-px rounded flex items-center gap-0.5"><CheckCircle size={6} /> 100/100</span>
                    </div>
                    <span className="text-[0.5625rem] sm:text-[0.5rem] text-[#aeaeb2] truncate block">{card.player} · {card.grade}</span>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(value)}</p>
                  </div>
                  <button onClick={() => navigate(`/redeem/${card.id}`)} className="bg-[#34c759] hover:bg-[#2db84e] text-white text-[0.6875rem] sm:text-[0.5rem] px-3 py-1.5 sm:py-1 rounded cursor-pointer transition-colors flex items-center gap-1 flex-shrink-0">
                    <Package size={10} /> <span className="hidden sm:inline">Redeem Physical Card</span><span className="sm:hidden">Redeem</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {/* Main */}
        <div className="lg:col-span-3">
          <div className="flex gap-px bg-[#eeeef0] rounded p-px w-fit mb-3">
            {(["positions", "orders"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 sm:py-1 rounded text-[0.75rem] sm:text-[0.625rem] cursor-pointer transition-all ${tab === t ? "bg-white text-[#1c1c1e] shadow-sm" : "text-[#8e8e93] hover:text-[#636366]"}`}>
                {t === "positions" ? `Holdings (${holdings.length})` : `Orders (${TRADE_HISTORY.length})`}
              </button>
            ))}
          </div>

          {tab === "positions" && (
            <>
              {/* Mobile holdings */}
              <div className="sm:hidden space-y-2">
                {holdings.map((h) => {
                  const card = CARDS.find((c) => c.id === h.cardId)!;
                  const value = h.markPrice * h.sharesOwned;
                  const pnl = (h.markPrice - h.avgEntry) * h.sharesOwned;
                  const pnlPct = ((h.markPrice - h.avgEntry) / h.avgEntry * 100).toFixed(2);
                  const isComplete = h.sharesOwned >= 100;
                  return (
                    <div key={h.cardId} className="bg-white border border-[#e8e8ec] rounded p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                            <span className={`text-[0.375rem] px-0.5 py-px rounded ${card.category === "Sports" ? "bg-blue-50 text-blue-600" : "bg-yellow-50 text-yellow-700"}`}>{card.category}</span>
                          </div>
                          <span className="text-[0.5625rem] text-[#aeaeb2]">{card.player} · {card.grade}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-[0.8125rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(value)}</p>
                          <p className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums ${pnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                            {pnl >= 0 ? "+" : ""}{formatCurrency(pnl)} ({Number(pnlPct) >= 0 ? "+" : ""}{pnlPct}%)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex-1 h-2 bg-[#eeeef0] rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${isComplete ? "bg-[#34c759]" : "bg-[#0f172a]"}`} style={{ width: `${h.sharesOwned}%` }} />
                        </div>
                        <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums ${isComplete ? "text-[#34c759]" : "text-[#8e8e93]"}`}>{h.sharesOwned}/100</span>
                      </div>
                      <div className="flex items-center justify-between text-[0.5rem] text-[#aeaeb2] mb-2">
                        <span>Avg entry: {formatCurrency(h.avgEntry)}</span>
                        <span>Mark: {formatCurrency(h.markPrice)}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {!isComplete && <button onClick={() => navigate(`/card/${card.id}`)} className="flex-1 text-[0.6875rem] text-[#636366] bg-[#f2f2f7] hover:bg-[#eeeef0] py-1.5 rounded cursor-pointer transition-colors text-center">Buy More</button>}
                        <button onClick={() => navigate(`/card/${card.id}`)} className={`${isComplete ? "flex-1" : "flex-1"} text-[0.6875rem] text-white bg-[#0f172a] hover:bg-[#1e293b] py-1.5 rounded cursor-pointer transition-colors text-center`}>Trade</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop table */}
              <div className="hidden sm:block bg-white border border-[#e8e8ec] rounded overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                      {["Card", "Shares", "Completion", "Avg Entry", "Mark Price", "Value", "P&L", ""].map((h) => (
                        <th key={h} className="text-left text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5 last:text-right">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {holdings.map((h) => {
                      const card = CARDS.find((c) => c.id === h.cardId)!;
                      const value = h.markPrice * h.sharesOwned;
                      const pnl = (h.markPrice - h.avgEntry) * h.sharesOwned;
                      const pnlPct = ((h.markPrice - h.avgEntry) / h.avgEntry * 100).toFixed(2);
                      const isComplete = h.sharesOwned >= 100;
                      return (
                        <tr key={h.cardId} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors group">
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded bg-[#f2f2f7] overflow-hidden flex-shrink-0"><img src={card.image} alt="" className="w-full h-full object-cover" /></div>
                              <div>
                                <div className="flex items-center gap-1">
                                  <span className="text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                                  <span className={`text-[0.375rem] px-0.5 py-px rounded ${card.category === "Sports" ? "bg-blue-50 text-blue-600" : "bg-yellow-50 text-yellow-700"}`}>{card.category}</span>
                                </div>
                                <span className="text-[0.4375rem] text-[#aeaeb2]">{card.player} · {card.grade}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{h.sharesOwned}/100</td>
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-1.5">
                              <div className="w-14 h-1.5 bg-[#eeeef0] rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${isComplete ? "bg-[#34c759]" : "bg-[#0f172a]"}`} style={{ width: `${h.sharesOwned}%` }} />
                              </div>
                              <span className={`text-[0.4375rem] font-[JetBrains_Mono,monospace] tabular-nums ${isComplete ? "text-[#34c759]" : "text-[#8e8e93]"}`}>{h.sharesOwned}%</span>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[0.625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(h.avgEntry)}</td>
                          <td className="px-3 py-2 text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(h.markPrice)}</td>
                          <td className="px-3 py-2 text-[0.625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(value)}</td>
                          <td className="px-3 py-2">
                            <span className={`text-[0.5625rem] font-[JetBrains_Mono,monospace] tabular-nums ${pnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>
                              {pnl >= 0 ? "+" : ""}{formatCurrency(pnl)}
                            </span>
                            <span className={`text-[0.4375rem] ml-0.5 ${pnl >= 0 ? "text-[#34c759]" : "text-[#ff3b30]"}`}>({Number(pnlPct) >= 0 ? "+" : ""}{pnlPct}%)</span>
                          </td>
                          <td className="px-3 py-2 text-right">
                            <div className="flex items-center justify-end gap-1">
                              {!isComplete && <button onClick={() => navigate(`/card/${card.id}`)} className="text-[0.4375rem] text-[#636366] bg-[#f2f2f7] hover:bg-[#eeeef0] px-2 py-0.5 rounded cursor-pointer transition-colors">Buy Remaining</button>}
                              <button onClick={() => navigate(`/card/${card.id}`)} className="text-[0.4375rem] text-white bg-[#0f172a] hover:bg-[#1e293b] px-2 py-0.5 rounded cursor-pointer transition-colors">Trade</button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === "orders" && (
            <>
              {/* Mobile order history */}
              <div className="sm:hidden space-y-1.5">
                {TRADE_HISTORY.map((tx) => {
                  const card = CARDS.find((c) => c.id === tx.cardId)!;
                  return (
                    <div key={tx.id} className="bg-white border border-[#e8e8ec] rounded p-3">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[0.5rem] px-1 py-px rounded ${tx.side === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>{tx.side.toUpperCase()}</span>
                          <span className="text-[0.75rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                        </div>
                        <span className="text-[0.5rem] text-[#34c759] bg-[#34c759]/8 px-1 py-px rounded">{tx.status.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center justify-between text-[0.625rem]">
                        <span className="text-[#aeaeb2]">{tx.shares} shares @ {formatCurrency(tx.price)}</span>
                        <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.total)}</span>
                      </div>
                      <p className="text-[0.5rem] text-[#c8c8cc] mt-0.5 font-[JetBrains_Mono,monospace]">{tx.date} · {tx.time}</p>
                    </div>
                  );
                })}
              </div>

              {/* Desktop order table */}
              <div className="hidden sm:block bg-white border border-[#e8e8ec] rounded overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#eeeef0] bg-[#fafbfc]">
                      {["Date", "Time", "Card", "Side", "Shares", "Price", "Fee", "Total", "Status"].map((h) => (
                        <th key={h} className="text-left text-[0.5rem] text-[#aeaeb2] uppercase tracking-wider px-3 py-1.5">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TRADE_HISTORY.map((tx) => {
                      const card = CARDS.find((c) => c.id === tx.cardId)!;
                      return (
                        <tr key={tx.id} className="border-b border-[#f5f5f7] last:border-b-0 hover:bg-[#fafbfc] transition-colors">
                          <td className="px-3 py-2 text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{tx.date}</td>
                          <td className="px-3 py-2 text-[0.5625rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums">{tx.time}</td>
                          <td className="px-3 py-2">
                            <span className="text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                            <span className="text-[0.4375rem] text-[#aeaeb2] ml-1">{card.player}</span>
                          </td>
                          <td className="px-3 py-2"><span className={`text-[0.4375rem] px-1 py-px rounded ${tx.side === "buy" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff3b30] bg-[#ff3b30]/8"}`}>{tx.side.toUpperCase()}</span></td>
                          <td className="px-3 py-2 text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{tx.shares}</td>
                          <td className="px-3 py-2 text-[0.5625rem] text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.price)}</td>
                          <td className="px-3 py-2 text-[0.5625rem] text-[#c8c8cc] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.fee)}</td>
                          <td className="px-3 py-2 text-[0.5625rem] text-[#1c1c1e] font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(tx.total)}</td>
                          <td className="px-3 py-2"><span className={`text-[0.4375rem] px-1 py-px rounded inline-flex items-center gap-0.5 ${tx.status === "filled" ? "text-[#34c759] bg-[#34c759]/8" : "text-[#ff9500] bg-[#ff9500]/8"}`}>{tx.status === "pending" && <Clock size={6} />} {tx.status.toUpperCase()}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-3">
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <div className="flex items-center gap-1 mb-2"><PieChart size={10} className="text-[#aeaeb2]" /><span className="text-[0.6875rem] sm:text-[0.5625rem] text-[#1c1c1e]">Allocation</span></div>
            <div className="space-y-2 sm:space-y-1.5">
              {holdings.map((h) => {
                const card = CARDS.find((c) => c.id === h.cardId)!;
                const value = h.markPrice * h.sharesOwned;
                const pct = ((value / totalEquity) * 100).toFixed(1);
                return (
                  <div key={h.cardId}>
                    <div className="flex justify-between text-[0.625rem] sm:text-[0.5rem] mb-0.5">
                      <span className="text-[#1c1c1e] font-[JetBrains_Mono,monospace]">{card.ticker}</span>
                      <span className="text-[#8e8e93] font-[JetBrains_Mono,monospace] tabular-nums">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 sm:h-1 bg-[#f2f2f7] rounded-full overflow-hidden">
                      <div className="h-full bg-[#0f172a] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="text-[0.5rem] sm:text-[0.375rem] text-[#c8c8cc] mt-0.5 font-[JetBrains_Mono,monospace] tabular-nums">{formatCurrency(value)} · {h.sharesOwned}/100</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-white border border-[#e8e8ec] rounded p-3">
            <span className="text-[0.6875rem] sm:text-[0.5625rem] text-[#1c1c1e] block mb-2">Quick Actions</span>
            <div className="space-y-1">
              <button onClick={() => navigate("/markets")} className="w-full text-left px-2 py-2 sm:py-1.5 rounded text-[0.6875rem] sm:text-[0.5rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] cursor-pointer transition-colors flex items-center gap-1.5"><BarChart3 size={12} /> Browse Markets</button>
              <button onClick={() => navigate("/redeem")} className="w-full text-left px-2 py-2 sm:py-1.5 rounded text-[0.6875rem] sm:text-[0.5rem] text-[#636366] hover:bg-[#f2f2f7] hover:text-[#1c1c1e] cursor-pointer transition-colors flex items-center gap-1.5"><Package size={12} /> My Redemptions</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
