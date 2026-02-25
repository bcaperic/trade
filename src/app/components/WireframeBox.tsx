import { ReactNode } from "react";

interface WireframeBoxProps {
  label: string;
  className?: string;
  children?: ReactNode;
  dashed?: boolean;
}

export function WireframeBox({ label, className = "", children, dashed = true }: WireframeBoxProps) {
  return (
    <div
      className={`bg-[#f5f5f7] ${dashed ? "border border-dashed border-[#c8c8cc]" : "border border-[#d4d4d8]"} rounded p-3 flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[#8e8e93] text-[0.6875rem] uppercase tracking-wider font-[Inter,sans-serif]">{label}</span>
      {children}
    </div>
  );
}

export function WireframeText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-[#e5e5ea] rounded h-2.5 ${className}`} />;
}

export function WireframeButton({ children, className = "", primary = false, onClick }: { children: ReactNode; className?: string; primary?: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`${primary ? "bg-[#3a3a3c] text-white" : "bg-[#e5e5ea] text-[#636366]"} rounded px-3 py-1.5 text-[0.75rem] text-center font-[Inter,sans-serif] ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function WireframeTable({ headers, rows }: { headers: string[]; rows?: string[][] }) {
  return (
    <div className="border border-dashed border-[#c8c8cc] rounded overflow-hidden">
      <div className="flex bg-[#ebebed]">
        {headers.map((h) => (
          <div key={h} className="flex-1 px-3 py-1.5 text-[0.625rem] text-[#8e8e93] uppercase tracking-wider font-[Inter,sans-serif] border-r border-dashed border-[#c8c8cc] last:border-r-0">
            {h}
          </div>
        ))}
      </div>
      {(rows || [["—", "—", "—", "—"]]).map((row, i) => (
        <div key={i} className="flex border-t border-dashed border-[#d4d4d8]">
          {row.map((cell, j) => (
            <div key={j} className="flex-1 px-3 py-2 text-[0.6875rem] text-[#636366] font-[Inter,sans-serif] border-r border-dashed border-[#e5e5ea] last:border-r-0">
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
