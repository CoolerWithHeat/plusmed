import React from "react";
import { Settings, LogOutIcon } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { SignOutDialog } from "@/components/sign-out-dialog";
import { useAuthStore } from "@/stores/auth-store";
import DashboardGeneralIcon from "@/components/icons/dashboard/general";
import RecipeIcon from "@/components/icons/dashboard/recipe";
import { cn } from "@/lib/utils";

export function UserMenu() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const location = useLocation();
	const { auth } = useAuthStore();
	const [signOutOpen, setSignOutOpen] = React.useState(false);

	const user = auth.user;
	const userName = user?.fullName || "User";
	const userEmail = user?.email || "";
	const userInitials = userName
		.split(" ")
		.map((n) => n[0])
		.join("")
		.toUpperCase()
		.slice(0, 2);

	const handleMenuItemClick = (path: string) => {
		navigate(path);
	};

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="ghost" className="gap-2 px-2 h-9">
						<Avatar className="size-9 rounded-full">
							<AvatarImage src={user?.profileImageUrl} alt={userName} />
							<AvatarFallback className="rounded-lg text-xs">
								{userInitials}
							</AvatarFallback>
						</Avatar>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className="w-56 rounded-lg p-2"
					align="end"
					sideOffset={8}
				>
					<DropdownMenuLabel className="p-0 font-normal">
						<div className="flex items-center gap-2 px-2 py-2 text-left text-sm">
							<Avatar className="size-8 rounded-2xl">
								<AvatarImage src={user?.profileImageUrl} alt={userName} />
								<AvatarFallback className="rounded-lg text-xs">
									{userInitials}
								</AvatarFallback>
							</Avatar>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-semibold">{userName}</span>
								<span className="text-muted-foreground truncate text-xs">
									{userEmail}
								</span>
							</div>
						</div>
					</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<DropdownMenuGroup className="space-y-1">
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/general")}
							className={cn(
								"rounded-xl py-2.5 cursor-pointer transition-all duration-200",
								location.pathname === "/dashboard/general"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "hover:bg-primary/5 focus:bg-primary/5"
							)}
						>
							<DashboardGeneralIcon width={16} height={16} className={cn(
                                location.pathname === "/dashboard/general" ? "text-white" : "text-gray-500"
                            )}/>
							{t("navigationLinks.general-page")}
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/prescriptions")}
							className={cn(
								"rounded-xl py-2.5 cursor-pointer transition-all duration-200",
								location.pathname === "/dashboard/prescriptions"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "hover:bg-primary/5 focus:bg-primary/5"
							)}
						>
							<RecipeIcon width={16} height={16}  className={cn(
                                location.pathname === "/dashboard/prescriptions" ? "text-white" : "text-gray-500"
                            )}/>
							{t("navigationLinks.prescriptions")}
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleMenuItemClick("/dashboard/settings")}
							className={cn(
								"rounded-xl py-2.5 cursor-pointer transition-all duration-200",
								location.pathname === "/dashboard/settings"
									? "bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
									: "hover:bg-primary/5 focus:bg-primary/5"
							)}
						>
							<Settings className={cn(location.pathname === "/dashboard/settings" ? "text-white" : "text-gray-500")} width={16} height={16}/>
							{t("navigationLinks.settings")}
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuItem
						className="text-red-600 focus:text-red-600 cursor-pointer"
						onClick={() => setSignOutOpen(true)}
					>
						<LogOutIcon className="size-4 text-red-600" />
						{t("common.signOut")}
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} />
		</>
	);
}
