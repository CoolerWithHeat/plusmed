import type { TFunction } from "i18next";
import {
	LayoutDashboard,
	ListTodo,
	MessagesSquare,
	Package,
	Users,
} from "lucide-react";
import type { SidebarData } from "../nav-item";

export const sidebarData = (t: TFunction): SidebarData => {
	return {
		navGroups: [
			{
				title: "",
				items: [
					{
						title: t("navigationLinks.general-page"),
						url: "/general",
						icon: LayoutDashboard,
					},
					{
						title: t("navigationLinks.schedule-appointment"),
						url: "/schedule-appointment",
						icon: ListTodo,
					},
					{
						title:  t("navigationLinks.credits-cards"),
						url: "/credit-cards",
						icon: Package,
					},
					{
						title:  t("navigationLinks.appointment"),
						url: "/appointment",
						badge: "3",
						icon: MessagesSquare,
					},
					{
						title:  t("navigationLinks.payment-history"),
						url: "/payment-history",
						icon: Users,
					},
					{
						title: t("navigationLinks.documents"),
						url: "/documents",
						icon: Users,
					},
					{
						title: t("navigationLinks.prescriptions"),
						url: "/prescriptions",
						icon: Users,
					},
					{
						title:t("navigationLinks.settings"),
						url: "/settings",
						icon: Users,
					},
				],
			},
		],
	};
};
