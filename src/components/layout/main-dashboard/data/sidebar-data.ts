import type { TFunction } from "i18next";
import { nanoid } from "nanoid";
import SidebarBalanc from "@/components/icons/sidebar-balanc";
import SidebarCalendarIcon from "@/components/icons/sidebar-calendar";
import SidebarDoctorIcon from "@/components/icons/sidebar-doctor";
import SidebarDocument from "@/components/icons/sidebar-document";
import SidebarMainIcon from "@/components/icons/sidebar-main";
import SidebarMessage from "@/components/icons/sidebar-message";
import SidebarPayment from "@/components/icons/sidebar-payment";
import SidebarRetsept from "@/components/icons/sidebar-retsept";
import SidebarSettings from "@/components/icons/sidebar-settings";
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
						icon: SidebarMainIcon,
						id: "general",
					},
					{
						title: t("navigationLinks.schedule-appointment"),
						url: "/dashboard/schedule-appointment",
						icon: SidebarDoctorIcon,
						id: "schedule-appointment",
					},
					{
						title: t("navigationLinks.appointment"),
						url: "/dashboard/appointment",
						icon: SidebarCalendarIcon,
						id: "appointment",
					},
					{
						title: t("navigationLinks.messages"),
						url: "/dashboard/messages",
						icon: SidebarMessage,
						id: "messages",
					},
					{
						title: t("navigationLinks.credits-cards"),
						url: "/dashboard/credit-cards",
						icon: SidebarBalanc,
						id: "credit-cards",
					},
					{
						title: t("navigationLinks.documents"),
						url: "/dashboard/documents",
						icon: SidebarDocument,
						id: "documents",
					},
					{
						title: t("navigationLinks.prescriptions"),
						url: "/dashboard/prescriptions",
						icon: SidebarRetsept,
						id: "prescriptions",
					},
					{
						title: t("navigationLinks.payment-history"),
						url: "/dashboard/payment-history",
						icon: SidebarPayment,
						id: "payment-history",
					},
					{
						title: t("navigationLinks.settings"),
						url: "/dashboard/settings",
						icon: SidebarSettings,
						id: "settings",
					},
				],
			},
		],
	};
};
