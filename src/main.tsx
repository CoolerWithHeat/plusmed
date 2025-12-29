(window as any).global = window;

import { createRoot } from "react-dom/client";
import { scan } from "react-scan";
import { GlobalProvider } from "./providers/global-provider.tsx";
import { RouterProvider } from "./providers/router-provider.tsx";
import "./styles/globals.css";


scan({
	enabled: true,
});

createRoot(document.getElementById("root")!).render(
	<GlobalProvider>
		<RouterProvider />
	</GlobalProvider>,
);
