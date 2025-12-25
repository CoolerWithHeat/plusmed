import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { memo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDeviceWidth } from "@/hooks/use-device-width";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/stores/sidebar-store";
import type { BaseNavItem, NavGroup } from "../nav-item";

interface Props {
	sidebarRoutes: NavGroup[];
}

function RenderItemsComponent({ sidebarRoutes }: Props) {
	const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
	const location = useLocation();
	const sidebarStore = useSidebar();
	const { isMobile } = useDeviceWidth();

	const toggleItem = (itemId: string) =>
		setOpenItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));

	// Check if any child is active for auto-expanding
	const isChildActive = (menuItem: BaseNavItem) =>
		menuItem.children?.some((child) => location.pathname === child.url);

	const handleItemClick = (menuItem: BaseNavItem, event: React.MouseEvent) => {
		if (menuItem.disabled) {
			event.preventDefault();
			return;
		}

		// Toggle parent if it has children
		if (menuItem?.children) {
			event.preventDefault();
			toggleItem(menuItem.id);
		}

		// Close sidebar in mobile view after navigation (only for leaf items)
		if (isMobile && sidebarStore?.isOpen && !menuItem?.children) {
			sidebarStore?.setIsOpen(false);
		}
	};

	return (
		<nav className="flex flex-col gap-1">
			{sidebarRoutes?.map((sidebarRoute) => (
				<div key={sidebarRoute.id}>
					{sidebarRoute.items.map((menuItem) => {
						const isActive = location.pathname === menuItem.url;
						const isOpen = openItems[menuItem.id] || isChildActive(menuItem);
						const IconComponent = menuItem.icon;

						return (
							<div key={menuItem.id}>
								<Link
									to={menuItem.disabled ? "#" : (menuItem.url as string)}
									className={cn(
										"relative flex cursor-pointer items-center justify-start gap-3 rounded-xl px-4 py-3 my-1 transition-all duration-200",
										"text-gray-600 hover:text-primary dark:text-gray-300",
										!menuItem.disabled && "hover:bg-primary/5 dark:hover:bg-primary/10",
										isActive &&
										"bg-primary text-white hover:bg-primary hover:text-white dark:bg-primary hover:dark:bg-primary dark:text-white",
										menuItem.disabled && "cursor-not-allowed opacity-50 dark:opacity-40",
										"group",
									)}
									aria-disabled={menuItem.disabled}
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
											className="absolute right-2 h-6 w-6 p-0 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
											aria-label={isOpen ? "Collapse menu" : "Expand menu"}
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												toggleItem(menuItem.id);
											}}
										>
											{isOpen ? (
												<ChevronDownIcon size={16} />
											) : (
												<ChevronRightIcon size={16} />
											)}
										</Button>
									)}
								</Link>

								{menuItem.children && isOpen && (
									<div className="ml-6 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
										{menuItem.children.map((child) => {
											const childIsActive = location.pathname === child.url;
											const ChildIcon = child.icon;
											return (
												<Link
													to={child.url as string}
													key={child.id}
													className={cn(
														"relative my-1 flex cursor-pointer items-center justify-start gap-3 rounded-xl px-4 py-2.5 text-[14px] transition-all duration-200",
														"text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary/90",
														"hover:bg-primary/5 dark:hover:bg-primary/10",
														childIsActive &&
														"bg-primary text-white hover:bg-primary hover:text-white dark:bg-primary dark:text-white",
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
				</div>
			))}
		</nav>
	);
}

export const RenderItems = memo(RenderItemsComponent);
