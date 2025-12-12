import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "../config/i18n";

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
			<Toaster richColors={true} theme="light" />
			<TooltipProvider>{children}</TooltipProvider>
		</QueryClientProvider>
	);
}

export { GlobalProvider, queryClient };
