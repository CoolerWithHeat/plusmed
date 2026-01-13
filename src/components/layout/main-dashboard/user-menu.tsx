import { Share1Icon } from "@radix-ui/react-icons";
import { ChevronDown, LogOutIcon, Settings } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardGeneralIcon from "@/components/icons/dashboard/general";
import { QRCodeShare } from "@/components/share-qrcode";
import { SignOutDialog } from "@/components/sign-out-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useQrShare } from "@/hooks/use-qrshare";
import { cn } from "@/lib/utils";
import type { UserInfo } from "@/types/auth-user";
import { useAuthStore } from "../../../stores/auth-store";

export function UserMenu() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { setShareUserInfo, shareUserInfo } = useQrShare();
  const [signOutOpen, setSignOutOpen] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const user = useAuthStore((state) => state.auth.user);
  const userName = user?.fullName || t("common.user");
  const userInitials =
    userName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const handleMenuItemClick = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="gap-2 rounded-full px-2 py-1 h-auto min-w-[150px]"
          >
            <ChevronDown
              className={cn(
                "size-4 shrink-0 transition-transform duration-200",
                isOpen && "rotate-180"
              )}
            />
            <span className="font-medium text-sm truncate flex-1 text-left">
              {userName}
            </span>
            <Avatar className="size-8 rounded-full">
              <AvatarImage src={user?.profileImageUrl} alt={userName} />
              <AvatarFallback className="rounded-full">
                {userInitials}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg p-1.5"
          sideOffset={4}
          align="end"
        >
          <DropdownMenuLabel className="p-0 font-normal mb-1">
            <div className="flex items-center gap-2 p-1.5 text-left text-sm">
              <Avatar className="size-8 rounded-full">
                <AvatarImage src={user?.profileImageUrl} alt={userName} />
                <AvatarFallback className="rounded-full bg-primary text-primary-foreground">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{userName}</span>
                {user?.mobileNumber && (
                  <span className="text-muted-foreground truncate text-xs">
                    {formatPhoneNumberIntl(user.mobileNumber) || ""}
                  </span>
                )}
              </div>
              <Button
                onClick={() => setShareUserInfo(true)}
                variant="secondary"
                size="icon"
                className="inline-flex lg:hidden items-center"
              >
                <Share1Icon />
              </Button>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="mb-1" />
          <DropdownMenuGroup className="space-y-0.5">
            <DropdownMenuItem
              onClick={() => handleMenuItemClick("/dashboard/general")}
              className={cn(
                "rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
                location.pathname === "/dashboard/general"
                  ? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
                  : "text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 focus:bg-primary/5 dark:focus:bg-primary/10 focus:text-primary dark:focus:text-primary"
              )}
            >
              <DashboardGeneralIcon
                width={18}
                height={18}
                className={cn(
                  "transition-colors",
                  location.pathname === "/dashboard/general"
                    ? "text-white"
                    : "text-gray-600 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary"
                )}
              />
              <span className="font-medium text-sm">
                {t("navigationLinks.general-page")}
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleMenuItemClick("/dashboard/settings")}
              className={cn(
                "rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
                location.pathname === "/dashboard/settings"
                  ? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
                  : "text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 focus:bg-primary/5 dark:focus:bg-primary/10 focus:text-primary dark:focus:text-primary"
              )}
            >
              <Settings
                width={18}
                height={18}
                className={cn(
                  "transition-colors",
                  location.pathname === "/dashboard/settings"
                    ? "text-white"
                    : "text-gray-600 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary"
                )}
              />
              <span className="font-medium text-sm">
                {t("navigationLinks.settings")}
              </span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="my-1" />
          <DropdownMenuItem
            onClick={() => setSignOutOpen(true)}
            className="rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 text-red-600 hover:bg-destructive hover:text-white focus:bg-destructive focus:text-white dark:text-red-400 dark:hover:bg-destructive/60 dark:hover:text-white dark:focus:bg-destructive/60 dark:focus:text-white group"
          >
            <LogOutIcon
              width={18}
              height={18}
              className="text-red-600 dark:text-red-400 group-hover:text-white dark:group-hover:text-white"
            />
            <span className="font-medium text-sm">{t("common.signOut")}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <QRCodeShare
        open={shareUserInfo}
        onClose={() => setShareUserInfo(false)}
        userId={user?.id}
        userInfo={user as UserInfo}
      />
      <SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} />
    </>
  );
}
