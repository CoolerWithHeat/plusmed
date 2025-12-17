import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "../config/i18n";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { DirectionProvider } from "./direction-provider";

const queryClient = new QueryClient({
	defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

interface Props {
	readonly children: ReactNode;
}

function GlobalProvider(props: Props) {
	const { children } = props;
	return (
		<QueryClientProvider client={queryClient}>
			<DirectionProvider>
				<Toaster richColors={true} theme="light" />
				<ReactQueryDevtools
					position="top"
					theme="light"
					buttonPosition="bottom-left"
				/>
				<TooltipProvider>{children}</TooltipProvider>
			</DirectionProvider>
		</QueryClientProvider>
	);
}

export { GlobalProvider, queryClient };
