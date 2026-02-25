import { RouterProvider } from "react-router";
import { router } from "./routes";
import { ViewModeProvider } from "./components/ViewModeContext";

export default function App() {
  return (
    <ViewModeProvider>
      <RouterProvider router={router} />
    </ViewModeProvider>
  );
}
