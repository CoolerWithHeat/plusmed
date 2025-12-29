import { X } from "lucide-react";
import { type FC, memo, useEffect, useRef } from "react";
import { Logo } from "@/components/common/logo";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { useOutsideAlerter } from "@/hooks/use-outside-alerter";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/stores/sidebar-store";
import { RenderItems } from "./sidebar-render-items";
import { useTranslation } from "react-i18next";
import { sidebarData } from "../data/sidebar-data";
import { checkingRoutesByRoute } from "@/utils/checking-route-by-role";
import type { RouteConfig } from "@/config/configure-route";

interface SidebarProps {
  className?: string;
}

const PageSidebarComponent: FC<SidebarProps> = ({ className }) => {
  const sideRef = useRef<HTMLDivElement | null>(null);
  const sidebarStore = useSidebar();
  const { isMobile } = useDeviceWidth();

  const { t } = useTranslation();
  const sidebarNavigationItems = sidebarData(t);
  const sidebarFilteredByRole = checkingRoutesByRoute(sidebarNavigationItems);

  useOutsideAlerter({
    ref: sideRef,
    handler: () => {
      if (isMobile) sidebarStore?.setIsOpen(false);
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
        "no-scrollbar fixed inset-0 z-50 min-h-[99.9%] w-full min-w-72 max-w-72 border border-gray-100 rounded-2xl overflow-y-auto bg-background pb-5 lg:relative shadow-sm transition-all duration-300 dark:border-gray-900",
        className,
        {
          "-ml-72": !sidebarStore?.isOpen,
          "-ml-0": sidebarStore?.isOpen,
        }
      )}
    >
      <div className="flex items-center justify-between px-6 py-6">
        <Logo />
        {isMobile && (
          <button
            type="button"
            onClick={sidebarStore?.onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        )}
      </div>
      <main className="px-4">
        <RenderItems sidebarRoutes={sidebarFilteredByRole as RouteConfig[]} />
      </main>
    </div>
  );
};

export const PageSidebar = memo(PageSidebarComponent);
