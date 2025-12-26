import { ChevronDown, LogOutIcon, Settings } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardGeneralIcon from "@/components/icons/dashboard/general";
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
import { cn } from "@/lib/utils";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import MyPatientsIcon from "@/components/icons/dashboard/patients";
import DashboardBalanceIcon from "@/components/icons/dashboard/balance";
import { CalendarIcon } from "@radix-ui/react-icons";

const { getUserInfo } = new TempRegisteredUserStorage();

export function UserMenu() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const location = useLocation();
	const [signOutOpen, setSignOutOpen] = React.useState(false);
	const [isOpen, setIsOpen] = React.useState(false);

	const { auth } = useAuthStore()

	const user = getUserInfo();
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
			<DropdownMenu onOpenChange={setIsOpen}>
				<DropdownMenuTrigger asChild>
					<Button variant="outline" className="gap-2 px-2">
						<Avatar className="size-6 rounded-lg">
							<AvatarImage src={user?.profileImageUrl} alt={userName} />
							<AvatarFallback className="rounded-lg">{userInitials}</AvatarFallback>
						</Avatar>
						<div className="truncate">{userName}</div>
						<ChevronDown
							className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
						/>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg p-1.5"
					sideOffset={4}
				>
					<DropdownMenuLabel className="p-0 font-normal mb-1">
						<div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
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
									: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
							)}
						>
							<DashboardGeneralIcon
								width={18}
								height={18}
								className={cn(
									"transition-colors",
									location.pathname === "/dashboard/general"
										? "text-white"
										: "text-gray-600 group-hover:text-primary",
								)}
							/>
							<span className="font-medium text-sm">
								{t("navigationLinks.general-page")}
							</span>
						</DropdownMenuItem>
						{/* {
							auth?.user?.role === "patient" && (
								<DropdownMenuItem
									onClick={() => handleMenuItemClick("/dashboard/prescriptions")}
									className={cn(
										"rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
										location.pathname === "/dashboard/prescriptions"
											? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
											: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
									)}
								>
									<RecipeIcon
										width={18}
										height={18}
										className={cn(
											"transition-colors",
											location.pathname === "/dashboard/appointment"
												? "text-white"
												: "text-gray-600 group-hover:text-primary",
										)}
									/>
									<span className="font-medium text-sm">
										{t("navigationLinks.prescriptions")}
									</span>
								</DropdownMenuItem>
							)
						} */}
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/appointment")}
							className={cn(
								"rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
								location.pathname === "/dashboard/appointment"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
							)}
						>
							<CalendarIcon
								width={18}
								height={18}
								className={cn(
									"transition-colors",
									location.pathname === "/dashboard/appointment"
										? "text-white"
										: "text-gray-600 group-hover:text-primary",
								)}
							/>
							<span className="font-medium text-sm">
								{t("navigationLinks.appointment")}
							</span>
						</DropdownMenuItem>
						{
							auth.user?.role === "doctor" && (
								<DropdownMenuItem
									onClick={() => handleMenuItemClick("/dashboard/my-patients")}
									className={cn(
										"rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
										location.pathname === "/dashboard/my-patients"
											? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
											: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
									)}
								>
									<MyPatientsIcon
										width={18}
										height={18}
										className={cn(
											"transition-colors",
											location.pathname === "/dashboard/my-patients"
												? "text-white"
												: "text-gray-600 group-hover:text-primary",
										)}
									/>
									<span className="font-medium text-sm">
										{t("navigationLinks.my-patients")}
									</span>
								</DropdownMenuItem>
							)
						}
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/credit-cards")}
							className={cn(
								"rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
								location.pathname === "/dashboard/credit-cards"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
							)}
						>
							<DashboardBalanceIcon
								width={18}
								height={18}
								className={cn(
									"transition-colors",
									location.pathname === "/dashboard/credit-cards"
										? "text-white"
										: "text-gray-600 group-hover:text-primary",
								)}
							/>
							<span className="font-medium text-sm">
								{t("navigationLinks.credits-cards")}
							</span>
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/settings")}
							className={cn(
								"rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 group",
								location.pathname === "/dashboard/settings"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "text-gray-600 hover:text-primary hover:bg-primary/5 focus:bg-primary/5 focus:text-primary",
							)}
						>
							<Settings
								width={18}
								height={18}
								className={cn(
									"transition-colors",
									location.pathname === "/dashboard/settings"
										? "text-white"
										: "text-gray-600 group-hover:text-primary",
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
						className="rounded-xl px-3 py-2 cursor-pointer transition-all duration-200 text-red-600 hover:text-red-600 hover:bg-red-50 focus:bg-red-50 focus:text-red-600"
					>
						<LogOutIcon width={18} height={18} className="text-red-600" />
						<span className="font-medium text-sm">{t("common.signOut")}</span>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} />
		</>
	);
}
