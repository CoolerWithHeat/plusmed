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
import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
              <TooltipProvider>
                <GoogleOAuthProvider clientId="835313542112-jee5ne723pmdn240hsd9c7clmk2cr7j1.apps.googleusercontent.com">
                  {children}
                </GoogleOAuthProvider>
              </TooltipProvider>
            </DirectionProvider>
          </FontProvider>
        </ThemeProvider>
      </ConfirmProvider>
    </QueryClientProvider>
  );
}

export { GlobalProvider, queryClient };
