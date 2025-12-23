import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "../config/i18n";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useParams } from "react-router-dom";
import { ConfirmProvider } from "@/contexts/confirm-modal/confirm-provider";
import { DirectionProvider } from "./direction-provider";
import { FontProvider } from "./font-provider";
import { ThemeProvider } from "./theme-provider";

const queryClient = new QueryClient({
	defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

interface Props {
	readonly children: ReactNode;
}

function GlobalProvider(props: Props) {
	const params = useParams();
	const { children } = props;

	const safeParams: Record<string, string> = {};

	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				safeParams[key] = String(value);
			}
		});
	}

	if (!children) return null;

	return (
		<QueryClientProvider client={queryClient}>
			<ConfirmProvider>
				<ThemeProvider>
					<FontProvider>
						<DirectionProvider>
							<Toaster richColors={true} theme="light" />
							<ReactQueryDevtools
								position="top"
								theme="light"
								buttonPosition="bottom-left"
								client={queryClient}
							/>
							<TooltipProvider>{children}</TooltipProvider>
						</DirectionProvider>
					</FontProvider>
				</ThemeProvider>
			</ConfirmProvider>
		</QueryClientProvider>
	);
}

export { GlobalProvider, queryClient };
