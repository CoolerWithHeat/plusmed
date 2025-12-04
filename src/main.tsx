import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GlobalProvider } from "./providers/global-provider.tsx";
import { RouterProvider } from "./providers/router-provider.tsx";
import "./styles/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalProvider>
      	<RouterProvider />
    </GlobalProvider>
  </StrictMode>
);
