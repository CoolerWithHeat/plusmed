import type { TFunction } from "i18next";
import {
	LayoutDashboard,
	ListTodo,
	MessagesSquare,
	Package,
	Users,
} from "lucide-react";
import { nanoid } from "nanoid";
import type { SidebarData } from "../nav-item";

export const sidebarData = (t: TFunction): SidebarData => {
	return {
		navGroups: [
			{
				title: "",
				id: nanoid(),
				items: [
					{
						title: t("navigationLinks.general-page"),
						url: "/dashboard/general",
						icon: LayoutDashboard,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.schedule-appointment"),
						url: "/dashboard/schedule-appointment",
						icon: ListTodo,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.credits-cards"),
						url: "/dashboard/credit-cards",
						icon: Package,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.appointment"),
						url: "/dashboard/appointment",
						badge: "3",
						icon: MessagesSquare,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.payment-history"),
						url: "/dashboard/payment-history",
						icon: Users,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.documents"),
						url: "/dashboard/documents",
						icon: Users,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.prescriptions"),
						url: "/dashboard/prescriptions",
						icon: Users,
						id: nanoid(),
					},
					{
						title: t("navigationLinks.settings"),
						url: "/dashboard/settings",
						icon: Users,
						id: nanoid(),
					},
				],
			},
		],
	};
};
