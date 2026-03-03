import { createContext, useContext, useState, ReactNode } from "react";

export type ViewMode = "ui" | "prototype";

interface ViewModeContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  isPrototype: boolean;
}

const ViewModeContext = createContext<ViewModeContextType>({
  mode: "ui",
  setMode: () => {},
  isPrototype: false,
});

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>("ui");
  return (
    <ViewModeContext.Provider value={{ mode, setMode, isPrototype: mode === "prototype" }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}
