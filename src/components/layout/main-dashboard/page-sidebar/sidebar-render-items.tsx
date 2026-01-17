import { Button } from "@/components/ui/button";
import type { RouteConfig } from "@/config/configure-route";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/stores/sidebar-store";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { memo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface Props {
  sidebarRoutes: RouteConfig[];
}

function RenderItemsComponent({ sidebarRoutes }: Props) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const location = useLocation();
  const sidebarStore = useSidebar();
  const { isMobile } = useDeviceWidth();

  const toggleItem = (itemId: string) =>
    setOpenItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));

  // Check if any child is active for auto-expanding
  const isChildActive = (menuItem: RouteConfig) =>
    menuItem.children?.some((child) => location.pathname.includes(child?.path));

  const handleItemClick = (menuItem: RouteConfig, event: React.MouseEvent) => {
    // Toggle parent if it has children
    if (menuItem?.children?.length) {
      event.preventDefault();
      toggleItem(menuItem.id as string);
    }

    // Close sidebar in mobile view after navigation (only for leaf items)
    if (isMobile && sidebarStore?.isOpen && !menuItem?.children) {
      sidebarStore?.setIsOpen(false);
    }
  };

  return (
    <nav className="flex flex-col gap-1">
      {sidebarRoutes.map((menuItem) => {
        // Special case: treat /dashboard/appointments as part of /dashboard/general
        const isAppointmentsOnGeneralPath =
          location.pathname.includes("/dashboard/appointments") &&
          menuItem.path === "/dashboard/general";

        const isActive =
          location.pathname.includes(menuItem.path) ||
          isAppointmentsOnGeneralPath;
        const isOpen = openItems[menuItem.id || 0] || isChildActive(menuItem);
        const IconComponent = menuItem.icon;

        return (
          <div key={menuItem.id}>
            <Link
              to={menuItem.path as string}
              className={cn(
                "relative flex cursor-pointer items-center justify-start gap-3 rounded-xl px-4 py-2.5 my-1 transition-all duration-200",
                "text-gray-600 hover:text-primary dark:text-gray-300",
                "hover:bg-primary/5 dark:hover:bg-primary/10",
                isActive &&
                  "bg-primary text-white hover:bg-primary hover:text-white dark:bg-primary hover:dark:bg-primary dark:text-white",
                menuItem.disabled &&
                  "cursor-not-allowed opacity-50 dark:opacity-40",
                "group",
              )}
              onClick={(event) => handleItemClick(menuItem, event)}
            >
              {IconComponent && (
                <span
                  className={cn(
                    "flex items-center justify-center flex-shrink-0 transition-colors",
                    isActive
                      ? "text-white dark:text-white"
                      : "text-gray-600 dark:text-gray-400 group-hover:text-primary dark:group-hover:text-primary/90",
                  )}
                >
                  <IconComponent width={20} height={20} />
                </span>
              )}
              <span className="font-medium text-sm flex items-center dark:text-gray-300">
                {menuItem.title}
              </span>
              {menuItem.children && (
                <Button
                  size="icon"
                  type="button"
                  variant="ghost"
                  className={cn(
                    "absolute right-2 h-6 w-6 p-0 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 group",
                  )}
                  aria-label={isOpen ? "Collapse menu" : "Expand menu"}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleItem(menuItem.id as string);
                  }}
                >
                  {isOpen ? (
                    <ChevronDownIcon
                      size={16}
                      className={
                        isActive ? "text-white hover:text-primary" : ""
                      }
                    />
                  ) : (
                    <ChevronRightIcon size={16} />
                  )}
                </Button>
              )}
            </Link>

            {menuItem.children && isOpen && (
              <div className="ml-6 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                {menuItem.children.map((child, childIndex) => {
                  const childIsActive = location.pathname.includes(child.path);
                  const ChildIcon = child.icon;
                  return (
                    <Link
                      to={child.path as string}
                      key={`${child.id}_${childIndex}`}
                      className={cn(
                        "relative my-1 flex cursor-pointer items-center justify-start gap-3 rounded-xl px-4 py-2 text-sm transition-all duration-200",
                        "text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary",
                        "hover:bg-primary/5 dark:hover:bg-primary/10",
                        childIsActive &&
                          "bg-primary text-white hover:bg-primary hover:text-white dark:bg-primary dark:text-white dark:hover:bg-primary hover:dark:text-white",
                        "group",
                      )}
                      onClick={() => {
                        if (isMobile && sidebarStore?.isOpen) {
                          sidebarStore?.setIsOpen(false);
                        }
                      }}
                    >
                      {ChildIcon && (
                        <span
                          className={cn(
                            "flex items-center justify-center flex-shrink-0 transition-colors",
                            childIsActive
                              ? "text-white dark:text-white"
                              : "text-gray-600 dark:text-gray-500 group-hover:text-primary dark:group-hover:text-primary/90",
                          )}
                        >
                          <ChildIcon width={18} height={18} />
                        </span>
                      )}
                      <span className="flex items-center dark:text-gray-300">
                        {child.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export const RenderItems = memo(RenderItemsComponent);
