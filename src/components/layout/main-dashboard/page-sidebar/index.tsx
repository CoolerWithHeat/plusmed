import { Logo } from "@/components/common/logo";
import { QRCodeShare } from "@/components/share-qrcode";
import { Button } from "@/components/ui/button";
import type { RouteConfig } from "@/config/configure-route";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { useOutsideAlerter } from "@/hooks/use-outside-alerter";
import { useQrShare } from "@/hooks/use-qrshare";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useSidebar } from "@/stores/sidebar-store";
import type { UserInfo } from "@/types/auth-user";
import { checkingRoutesByRoute } from "@/utils/checking-route-by-role";
import { Share1Icon } from "@radix-ui/react-icons";
import { X } from "lucide-react";
import { type FC, memo, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { sidebarData } from "../data/sidebar-data";
import { RenderItems } from "./sidebar-render-items";

interface SidebarProps {
  className?: string;
}

const PageSidebarComponent: FC<SidebarProps> = ({ className }) => {
  const sideRef = useRef<HTMLDivElement | null>(null);
  const sidebarStore = useSidebar();
  const { isMobile, isTablet } = useDeviceWidth();
  const {
    auth: { user },
  } = useAuthStore();

  const { t } = useTranslation();
  const sidebarNavigationItems = sidebarData(t);
  const sidebarFilteredByRole = checkingRoutesByRoute(
    sidebarNavigationItems,
    user?.role || "guest",
  );

  const { setShareUserInfo, shareUserInfo } = useQrShare();

  useOutsideAlerter({
    ref: sideRef,
    handler: () => {
      if (isTablet || isMobile) sidebarStore?.setIsOpen(false);
    },
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isModifierKey = event.ctrlKey || event.metaKey;
      const isBKey = event.key === "b" || event.key === "B";

      if (isModifierKey && isBKey) {
        event.preventDefault();
        sidebarStore?.toggleOpen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sidebarStore]);

  return (
    <div
      ref={sideRef}
      className={cn(
        "no-scrollbar fixed inset-y-0 left-0 z-50 h-screen w-72 border border-gray-100 rounded-2xl overflow-y-auto bg-background pb-2 lg:relative shadow-sm transition-all duration-300 dark:border-gray-900",
        className,
        {
          "-ml-72": !sidebarStore?.isOpen,
          "ml-0": sidebarStore?.isOpen,
        },
      )}
    >
      <div className="flex items-center justify-between px-6 py-6">
        <Logo />
        {(isMobile || isTablet) && (
          <button
            type="button"
            onClick={sidebarStore?.onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        )}

        <Button
          onClick={() => setShareUserInfo(true)}
          variant="secondary"
          size="icon"
          className="hidden lg:inline-flex items-center justify-center"
        >
          <Share1Icon />
        </Button>
      </div>
      <QRCodeShare
        open={shareUserInfo}
        onClose={() => setShareUserInfo(false)}
        userId={user?.id}
        userInfo={user as UserInfo}
      />
      <main className="px-4">
        <RenderItems sidebarRoutes={sidebarFilteredByRole as RouteConfig[]} />
      </main>
    </div>
  );
};

export const PageSidebar = memo(PageSidebarComponent);
