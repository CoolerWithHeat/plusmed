import type { TFunction } from "i18next";
import { Bell, Monitor, NetworkIcon, Palette, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Outlet } from "react-router-dom";

import { Separator } from "@/components/ui/separator";
import { Main } from "./_components/main";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";

export const getSidebarNavItems = (t: TFunction) => [
  {
    title: t("dashboard.linkedDevices.all.titleAccount"),
    href: "/dashboard/settings/account",
    icon: <Wrench size={18} />,
  },
  {
    title: t("dashboard.linkedDevices.all.titleAppearance"),
    href: "/dashboard/settings/appearance",
    icon: <Palette size={18} />,
  },
  {
    title: t("dashboard.linkedDevices.all.titleNotifications"),
    href: "/dashboard/settings/notifications",
    icon: <Bell size={18} />,
  },
  {
    title: t("dashboard.linkedDevices.all.titleDisplay"),
    href: "/dashboard/settings/display",
    icon: <Monitor size={18} />,
  },
  {
    title: t("dashboard.linkedDevices.all.titleDevices"),
    href: "/dashboard/settings/devices",
    icon: <NetworkIcon size={18} />,
  },
];

export default function SettingsPage() {
  const { t } = useTranslation();
  return (
    <PageWrapper className=" space-y-4">
      <DynamicBreadcrumbs
        items={[
          {
            link: location.pathname,
            title: t("dashboard.linkedDevices.notifications.settings"),
          },
        ]}
      />
      <Main fixed className="bg-background rounded-lg">
        <div className="space-y-3">
          <h1 className="text-xl font-bold tracking-tight md:text-2xl">
            {t("dashboard.linkedDevices.notifications.settings")}
          </h1>
          <p className="text-muted-foreground text-sm">
            {t("dashboard.linkedDevices.notifications.account")}
          </p>
        </div>
        <Separator className="my-3 lg:my-4" />
        <div className="flex space-y-2 overflow-hidden md:space-y-2 lg:space-y-0 ">
          <div className="flex w-full overflow-y-hidden">
            <Outlet />
          </div>
        </div>
      </Main>
    </PageWrapper>
  );
}
