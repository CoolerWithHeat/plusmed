import { Bell, Monitor, NetworkIcon, Palette, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Main } from "./_components/main";
import { SidebarNav } from "./_components/sidebar-nav";

const sidebarNavItems = [
	{
		title: "Account",
		href: "/dashboard/settings/account",
		icon: <Wrench size={18} />,
	},
	{
		title: "Appearance",
		href: "/dashboard/settings/appearance",
		icon: <Palette size={18} />,
	},
	{
		title: "Notifications",
		href: "/dashboard/settings/notifications",
		icon: <Bell size={18} />,
	},
	{
		title: "Display",
		href: "/dashboard/settings/display",
		icon: <Monitor size={18} />,
	},
	{
		title: "Devices",
		href: "/dashboard/settings/devices",
		icon: <NetworkIcon size={18} />,
	},
];

export default function SettingsPage() {
	const { t } = useTranslation();
	return (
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
			<div className="flex flex-1 flex-col space-y-2 overflow-hidden md:space-y-2 lg:flex-row lg:space-y-0 lg:space-x-12">
				<aside className="top-0 lg:sticky lg:w-1/5">
					<SidebarNav items={sidebarNavItems} />
				</aside>
				<div className="flex w-full overflow-y-hidden p-1">
					<Outlet />
				</div>
			</div>
		</Main>
	);
}
