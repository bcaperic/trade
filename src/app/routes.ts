import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Landing } from "./components/pages/Landing";
import { Explore } from "./components/pages/Explore";
import { AssetDetail } from "./components/pages/AssetDetail";
import { BuyFlow } from "./components/pages/BuyFlow";
import { CreateListing } from "./components/pages/CreateListing";
import { Portfolio } from "./components/pages/Portfolio";
import { Auth } from "./components/pages/Auth";
import { KYCNotice } from "./components/pages/KYCNotice";
import { TrustCenter } from "./components/pages/TrustCenter";
import { NotFound } from "./components/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Landing },
      { path: "explore", Component: Explore },
      { path: "asset/:id", Component: AssetDetail },
      { path: "buy/:id", Component: BuyFlow },
      { path: "sell", Component: CreateListing },
      { path: "portfolio", Component: Portfolio },
      { path: "auth", Component: Auth },
      { path: "kyc", Component: KYCNotice },
      { path: "trust", Component: TrustCenter },
      { path: "*", Component: NotFound },
    ],
  },
]);
