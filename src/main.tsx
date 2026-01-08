import { createRoot } from "react-dom/client";
import { scan } from "react-scan";
import GlobalProvider from "./providers/global-provider.tsx";
import { RouterProvider } from "./providers/router-provider.tsx";
import "./styles/globals.css";
import { BrowserRouter as Router } from "react-router-dom";

scan({
  enabled: true,
});

createRoot(document.getElementById("root")!).render(
  <Router>
    <GlobalProvider>
      <RouterProvider />
    </GlobalProvider>
  </Router>,
);
