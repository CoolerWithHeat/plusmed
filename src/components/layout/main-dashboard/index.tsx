import { Outlet } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { LayoutProvider } from "@/contexts/layout-provider";
import { AppSidebar } from "./app-sidebar";
import { SiteHeader } from "./header";

export default function DashboardLayout() {
	return (
		<LayoutProvider>
			<SidebarProvider>
				<AppSidebar collapsible="offcanvas" variant="inset" />
				<SidebarInset>
					<SiteHeader />
					<div className="flex flex-1 flex-col">
						<div className="@container/main flex flex-1 flex-col gap-2">
							<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
								<Outlet />
							</div>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</LayoutProvider>
	);
}
