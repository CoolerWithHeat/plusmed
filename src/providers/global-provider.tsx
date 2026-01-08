import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ConfirmProvider } from "@/contexts/confirm-modal/confirm-provider";
import "../config/i18n";
import { DirectionProvider } from "./direction-provider";
import { FontProvider } from "./font-provider";
import { ThemeProvider } from "./theme-provider";
import { useRequestGeolocation } from "../hooks/location/use-geo-location";

export const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

interface Props {
  readonly children: ReactNode;
}

export default function GlobalProvider(props: Props) {
  const params = useParams();
  const { children } = props;

  const safeParams: Record<string, string> = {};

  useRequestGeolocation();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        safeParams[key] = String(value);
      }
    });
  }

  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <ConfirmProvider>
          <ThemeProvider>
            <FontProvider>
              <DirectionProvider>
                <Toaster richColors={true} closeButton theme="light" />
                <ReactQueryDevtools
                  position="top"
                  theme="light"
                  buttonPosition="bottom-left"
                  client={queryClient}
                />
                <TooltipProvider>
                  <GoogleOAuthProvider
                    clientId={`${import.meta.env.VITE_GOOGLE_CLIENT_ID}`}
                  >
                    {children}
                  </GoogleOAuthProvider>
                </TooltipProvider>
              </DirectionProvider>
            </FontProvider>
          </ThemeProvider>
        </ConfirmProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}
