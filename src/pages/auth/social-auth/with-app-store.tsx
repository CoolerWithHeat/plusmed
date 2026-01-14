import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import AppleIcon from "@/components/icons/brand-icons/apple-icon";
import { Button } from "@/components/ui/button";
import { useAppleAuth } from "@/hooks/use-apple-provider";
import { AuthProvider } from "@/services/auth/providers";

const { useLoginWithIosProvider } = new AuthProvider();

const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID || "";

const isAppleDevice = (): boolean => {
  const userAgent = navigator.userAgent.toLowerCase();
  const platform = navigator.platform?.toLowerCase() || "";

  const isMac = platform.includes("mac") || userAgent.includes("macintosh");

  const isIOS =
    /iphone|ipad|ipod/.test(userAgent) ||
    (platform.includes("mac") && navigator.maxTouchPoints > 1);

  return isMac || isIOS;
};

const WithAppStore = () => {
  const { t } = useTranslation();

  const { mutateAsync, isPending: isMutating } = useLoginWithIosProvider();

  const {
    signIn,
    isLoading: isAppleLoading,
    isReady,
    error,
  } = useAppleAuth({
    clientId: APPLE_CLIENT_ID,
    redirectURI: window.location.origin,
  });

  const isApple = useMemo(() => isAppleDevice(), []);

  const handleAppleLogin = async () => {
    try {
      const result = await signIn();

      if (!result) {
        if (error) {
          toast.error(error);
        }
        return;
      }

      await mutateAsync({
        idToken: result.idToken,
        provider: "apple",
      });
    } catch (err) {
      console.error("Apple login error:", err);
      toast.error(t("auth.login.failedToLogin"));
    }
  };

  const isLoading = isAppleLoading || isMutating;

  const isDisabled = !isApple || !APPLE_CLIENT_ID || !isReady;

  if (!isApple) {
    return null;
  }

  return (
    <Button
      variant={"outline"}
      size={"xl"}
      className="!bg-background rounded-xl text-foreground text-base font-medium w-full"
      onClick={handleAppleLogin}
      disabled={isDisabled || isLoading}
      isLoading={isLoading}
    >
      <AppleIcon width={29} height={29} /> {t("auth.login.loginWithApple")}
    </Button>
  );
};

export default WithAppStore;
