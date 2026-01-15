import { CalendarIcon } from "@radix-ui/react-icons";
import type { TFunction } from "i18next";
import {
    HistoryIcon,
    MessageCircleIcon,
    MessageSquareMore,
    Settings,
} from "lucide-react";
import Balance from "@/components/icons/dashboard/balance";
import DoctorIcon from "@/components/icons/dashboard/doctor";
import DocumentsIcon from "@/components/icons/dashboard/documents";
import DashboardGeneralIcon from "@/components/icons/dashboard/general";
import MyPatientsIcon from "@/components/icons/dashboard/patients";
import RecipeIcon from "@/components/icons/dashboard/recipe";
import type { BaseNavItem } from "../nav-item";

export const sidebarData = (t: TFunction): BaseNavItem[] => {
	return [
		{
			title: t("navigationLinks.general-page"),
			path: "/dashboard/general",
			icon: DashboardGeneralIcon,
			id: "general",
			roles: ["doctor", "admin", "patient"],
		},
		{
			title: t("navigationLinks.my-patients"),
			path: "/dashboard/my-patients",
			icon: MyPatientsIcon,
			id: "my-patients",
			roles: ["doctor", "admin"],
		},
		{
			title: t("navigationLinks.appointment"),
			path: "/dashboard/appointment",
			icon: CalendarIcon,
			id: "appointment",
			roles: ["doctor", "admin"],
		},
		{
			title: t("navigationLinks.messages"),
			path: "/dashboard/messages",
			icon: MessageCircleIcon,
			id: "messages",
			roles: ["admin", "doctor", "patient"],
		},
		{
			title: t("navigationLinks.prescriptions"),
			path: "/dashboard/prescriptions",
			icon: RecipeIcon,
			id: "prescriptions",
			roles: ["patient", "admin", "doctor"],
		},
		{
			title: t("navigationLinks.feedbacks"),
			path: "/dashboard/feedbacks",
			icon: MessageSquareMore,
			id: "feedbacks",
			roles: ["admin", "doctor", "patient"],
		},
		{
			title: t("navigationLinks.doctors"),
			path: "/dashboard/doctors",
			icon: DoctorIcon,
			id: "doctors",
			roles: ["admin", "patient", "doctor"],
		},
		{
			title: t("navigationLinks.credits-cards"),
			path: "/dashboard/credit-cards",
			icon: Balance,
			id: "credit-cards",
			roles: ["admin", "doctor", "patient"],
		},
		{
			title: t("navigationLinks.documents"),
			path: "/dashboard/documents",
			icon: DocumentsIcon,
			id: "documents",
			roles: ["admin", "doctor", "patient"],
		},
		{
			title: t("navigationLinks.payment-history"),
			path: "/dashboard/payment-history",
			icon: HistoryIcon,
			id: "payment-history",
			roles: ["patient", "doctor", "admin"],
		},
		{
			title: t("navigationLinks.settings"),
			path: "/dashboard/settings",
			icon: Settings,
			id: "settings",
			roles: ["admin", "doctor", "patient"],
			children: [
				{
					title: t("dashboard.linkedDevices.all.titleAccount"),
					path: "/dashboard/settings/account",
					roles: ["admin", "doctor", "patient"],
					id: "settings-account",
				},
				{
					title: t("dashboard.linkedDevices.all.titleNotifications"),
					path: "/dashboard/settings/notifications",
					id: "settings-notifications",
					roles: ["admin", "doctor", "patient"],
				},
				{
					title: t("dashboard.linkedDevices.all.titleAppearance"),
					path: "/dashboard/settings/appearance",
					id: "settings-appearance",
					roles: ["admin", "doctor", "patient"],
				},
				{
					title: t("dashboard.linkedDevices.all.titleDevices"),
					path: "/dashboard/settings/devices",
					id: "settings-appearance",
					roles: ["admin", "doctor", "patient"],
				},
			],
		},
	];
};
