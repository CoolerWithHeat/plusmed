import { CalendarIcon } from "@radix-ui/react-icons";
import type { TFunction } from "i18next";
import {
	HistoryIcon,
	MessageCircleIcon,
	MessageSquareMore,
	Settings,
} from "lucide-react";
import { nanoid } from "nanoid";
import Balance from "@/components/icons/dashboard/balance";
import DoctorIcon from "@/components/icons/dashboard/doctor";
import DocumentsIcon from "@/components/icons/dashboard/documents";
import DashboardGeneralIcon from "@/components/icons/dashboard/general";
import RecipeIcon from "@/components/icons/dashboard/recipe";
import type { SidebarData } from "../nav-item";
import MyPatientsIcon from "@/components/icons/dashboard/patients";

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
						icon: DashboardGeneralIcon,
						id: "general",
						roles: ["doctor", "admin", "patient"],
					},
					{
						title: t("navigationLinks.my-patients"),
						url: "/dashboard/my-patients",
						icon: MyPatientsIcon,
						id: "my-patients",
						roles: ["doctor", "admin"],
					},
					{
						title: t("navigationLinks.appointment"),
						url: "/dashboard/appointment",
						icon: CalendarIcon,
						id: "appointment",
						roles: ["patient", "doctor", "admin"],
					},
					{
						title: t("navigationLinks.messages"),
						url: "/dashboard/messages",
						icon: MessageCircleIcon,
						id: "messages",
						roles: ["admin", "doctor", "patient"],
					},
					{
						title: t("navigationLinks.credits-cards"),
						url: "/dashboard/credit-cards",
						icon: Balance,
						id: "credit-cards",
						roles: ["admin", "doctor", "patient"],
					},
					{
						title: t("navigationLinks.documents"),
						url: "/dashboard/documents",
						icon: DocumentsIcon,
						id: "documents",
						roles: ["admin", "doctor"],
					},
					{
						title: t("navigationLinks.prescriptions"),
						url: "/dashboard/prescriptions",
						icon: RecipeIcon,
						id: "prescriptions",
						roles: ["doctor", "patient", "admin"],
					},
					{
						title: t("navigationLinks.feedbacks"),
						url: "/dashboard/feedbacks",
						icon: MessageSquareMore,
						id: "feedbacks",
						roles: ["admin", "doctor", "patient"],
					},
					{
						title: t("navigationLinks.doctors"),
						url: "/dashboard/doctors",
						icon: DoctorIcon,
						id: "doctors",
						roles: ["admin", "patient", "doctor"],
					},
					{
						title: t("navigationLinks.payment-history"),
						url: "/dashboard/payment-history",
						icon: HistoryIcon,
						id: "payment-history",
						roles: ["patient", "doctor", "admin"],
					},
					{
						title: t("navigationLinks.settings"),
						url: "/dashboard/settings",
						icon: Settings,
						id: "settings",
						roles: ["admin", "doctor", "patient"],
						children: [
							{
								title: t("dashboard.linkedDevices.all.titleAccount"),
								url: "/dashboard/settings/account",
								roles: ["admin", "doctor", "patient"],
								id: "settings-account",
							},
							{
								title: t("dashboard.linkedDevices.all.titleAppearance"),
								url: "/dashboard/settings/appearance",
								id: "settings-appearance",
								roles: ["admin", "doctor", "patient"],
							},
							{
								title: t("dashboard.linkedDevices.all.titleNotifications"),
								url: "/dashboard/settings/notifications",
								id: "settings-appearance",
								roles: ["admin", "doctor", "patient"],
							},
							{
								title: t("dashboard.linkedDevices.all.titleDevices"),
								url: "/dashboard/settings/devices",
								id: "settings-appearance",
								roles: ["admin", "doctor", "patient"],
							},
						],
					},
				],
			},
		],
	};
};
