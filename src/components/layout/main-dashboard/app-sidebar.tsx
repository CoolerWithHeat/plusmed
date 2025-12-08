import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarProvider,
	SidebarRail,
} from "@/components/ui/sidebar";
import { useLayout } from "@/contexts/layout-provider";
import { AppTitle } from "./app-title";
import { sidebarData } from "./data/sidebar-data";
import { NavGroup } from "./nav-group";
import { useTranslation } from "react-i18next";

export function AppSidebar() {
	const { collapsible, variant } = useLayout();
	const {t} = useTranslation();
	const navigationItems = sidebarData(t);
	return (
		<SidebarProvider className="bg-[#F5F6F8]">
			<Sidebar
				collapsible={collapsible}
				variant={variant}
				className="bg-white m-3 rounded-xl border border-[#000D240D]"
			>
				<SidebarHeader>
					<AppTitle />
				</SidebarHeader>
				<SidebarContent className="">
					{navigationItems.navGroups.map((props) => (
						<NavGroup key={props.title} {...props} />
					))}
				</SidebarContent>
				<SidebarRail />
			</Sidebar>
		</SidebarProvider>
	);
}
