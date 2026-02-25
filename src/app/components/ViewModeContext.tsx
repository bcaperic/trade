import { createContext, useContext, useState, ReactNode } from "react";

export type ViewMode = "wireframe" | "ui" | "prototype";

interface ViewModeContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  isWireframe: boolean;
}

const ViewModeContext = createContext<ViewModeContextType>({
  mode: "wireframe",
  setMode: () => {},
  isWireframe: true,
});

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>("ui");
  return (
    <ViewModeContext.Provider value={{ mode, setMode, isWireframe: mode === "wireframe" }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}