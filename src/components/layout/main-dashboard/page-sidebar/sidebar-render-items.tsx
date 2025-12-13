import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { memo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/stores/sidebar-store";
import type { BaseNavItem, SidebarData } from "../nav-item";

interface Props {
	sidebarRoutes: SidebarData;
}

function RenderItemsComponent({ sidebarRoutes }: Props) {
	const { t } = useTranslation();
	const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
	const location = useLocation();
	const navigate = useNavigate();
	const sidebarStore = useSidebar();
	const { isMobile } = useDeviceWidth();

	const toggleItem = (itemId: string) =>
		setOpenItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));

	const handleItemClick = (menuItem: BaseNavItem, event: React.MouseEvent) => {
		if (menuItem.disabled) {
			event.preventDefault();
			return;
		}

		// If item has children, toggle the open state
		if (menuItem?.children) {
			event.preventDefault();
			toggleItem(menuItem.id);
		}

		// Close sidebar in mobile view after navigation
		if (isMobile && sidebarStore?.isOpen && !menuItem?.children) {
			sidebarStore?.setIsOpen(false);
		}

        console.log('menuItem', menuItem)
    };

	return (
		<>
			{sidebarRoutes.navGroups?.map((sidebarRoute) => (
				<div key={sidebarRoute.id}>
					{sidebarRoute.items.map((menuItem) => {
						const isActive =
							location.pathname.includes(menuItem.id.toLowerCase()) ||
							location.pathname === menuItem.url;

						const isOpen = openItems[menuItem.id] || false;

						return (
							<div key={menuItem.id}>
								<Link
									to={menuItem.disabled ? "#" : (menuItem.url as string)}
									className={cn(
										"relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5",
										"opacity-80 disabled:opacity-50",
										!menuItem.disabled && "hover:bg-gray-700 hover:opacity-100",
										isActive && "bg-gray-700",
										menuItem.disabled && "cursor-not-allowed opacity-50",
										menuItem?.children ? "my-0" : "my-1",
									)}
									aria-disabled={menuItem.disabled}
									onClick={(event) => handleItemClick(menuItem, event)}
								>
									{/* {menuItem.icon} */}
									<h4 className="font-medium md:text-base text-sm">{menuItem.title}</h4>
									{menuItem.children && (
										<Button
											size="icon"
											type="button"
											variant="secondary"
											className="absolute right-2 h-max w-max bg-gray-700 p-1 text-white hover:bg-gray-600"
											aria-label={isOpen ? "Collapse menu" : "Expand menu"}
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												toggleItem(menuItem.id);
											}}
										>
											{isOpen ? <ChevronDownIcon /> : <ChevronRightIcon />}
										</Button>
									)}
								</Link>
								{menuItem.children && isOpen ? (
									<div className="ml-3 border-indigo-600/30 border-l-2 pl-3">
										{menuItem?.children?.map((child) => {
											const childIsActive =
												location.pathname === child.url ||
												location.pathname.includes(child.id.toLowerCase());
											return (
												<Link
													className={cn(
														"relative my-1 flex cursor-pointer md:text-base text-sm items-center justify-start gap-2 rounded-sm px-2 py-1.5",
														"opacity-80 hover:bg-gray-700 hover:opacity-100",
														childIsActive && "bg-gray-700",
													)}
													to={child.url as string}
													key={child.id}
													onClick={() => {
														if (isMobile && sidebarStore?.isOpen) {
															sidebarStore?.setIsOpen(false);
														}
													}}
												>
													{/* {child.icon && child.icon} */}
													{child.title}
												</Link>
											);
										})}
									</div>
								) : null}
							</div>
						);
					})}
				</div>
			))}
		</>
	);
}
export const RenderItems = memo(RenderItemsComponent);
