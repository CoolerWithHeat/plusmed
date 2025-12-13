import { useTranslation } from "react-i18next";
import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarRail,
} from "@/components/ui/sidebar";
import { AppTitle } from "./app-title";
import { sidebarData } from "./data/sidebar-data";
import { NavGroup } from "./nav-group";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const { t } = useTranslation();
	const navigationItems = sidebarData(t);
	return (
		<Sidebar className="bg-background z-50" {...props}>
			<SidebarHeader>
				<AppTitle />
			</SidebarHeader>

			<SidebarContent>
				{navigationItems.navGroups.map((props) => (
					<NavGroup key={props.title} {...props} />
				))}
			</SidebarContent>
			<SidebarRail />
		</Sidebar>
	);
}
