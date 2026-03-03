import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Landing } from "./components/pages/Landing";
import { Markets } from "./components/pages/Markets";
import { Trading } from "./components/pages/Trading";
import { Portfolio } from "./components/pages/Portfolio";
import { RedeemFlow } from "./components/pages/RedeemFlow";
import { Trust } from "./components/pages/Trust";
import { Auth } from "./components/pages/Auth";
import { NotFound } from "./components/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Landing },
      { path: "markets", Component: Markets },
      { path: "card/:id", Component: Trading },
      { path: "portfolio", Component: Portfolio },
      { path: "redeem", Component: RedeemFlow },
      { path: "redeem/:id", Component: RedeemFlow },
      { path: "trust", Component: Trust },
      { path: "auth", Component: Auth },
      { path: "*", Component: NotFound },
    ],
  },
]);
