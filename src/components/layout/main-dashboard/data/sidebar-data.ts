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
          },
          // {
          // 	title: t("navigationLinks.schedule-appointment"),
          // 	url: "/dashboard/schedule-appointment",
          // 	icon: DoctorIcon,
          // 	id: "schedule-appointment",
          // },
          {
            title: t("navigationLinks.appointment"),
            url: "/dashboard/appointment",
            icon: CalendarIcon,
            id: "appointment",
          },
          {
            title: t("navigationLinks.messages"),
            url: "/dashboard/messages",
            icon: MessageCircleIcon,
            id: "messages",
          },
          {
            title: t("navigationLinks.credits-cards"),
            url: "/dashboard/credit-cards",
            icon: Balance,
            id: "credit-cards",
          },
          {
            title: t("navigationLinks.documents"),
            url: "/dashboard/documents",
            icon: DocumentsIcon,
            id: "documents",
          },
          {
            title: t("navigationLinks.prescriptions"),
            url: "/dashboard/prescriptions",
            icon: RecipeIcon,
            id: "prescriptions",
          },
          {
            title: t("navigationLinks.feedbacks"),
            url: "/dashboard/feedbacks",
            icon: MessageSquareMore,
            id: "feedbacks",
          },
          {
            title: t("navigationLinks.doctors"),
            url: "/dashboard/doctors",
            icon: DoctorIcon,
            id: "doctors",
          },
          {
            title: t("navigationLinks.payment-history"),
            url: "/dashboard/payment-history",
            icon: HistoryIcon,
            id: "payment-history",
          },
          {
            title: t("navigationLinks.settings"),
            url: "/dashboard/settings",
            icon: Settings,
            id: "settings",
            children: [
              {
                title:  t("dashboard.linkedDevices.all.titleAccount"),
                url: "/dashboard/settings/account",
                id: "settings-account",
              },
              {
                title: t("dashboard.linkedDevices.all.titleAppearance"),
                url: "/dashboard/settings/appearance",
                id: "settings-appearance",
              },
			        {
                title: t("dashboard.linkedDevices.all.titleNotifications"),
                url: "/dashboard/settings/notifications",
                id: "settings-appearance",
              },
			       {
                title: t("dashboard.linkedDevices.all.titleDisplay"),
                url: "/dashboard/settings/display",
                id: "settings-appearance",
              },
			     {
                title: t("dashboard.linkedDevices.all.titleDevices"),
                url: "/dashboard/settings/devices",
                id: "settings-appearance",
              },
            ],
          },
        ],
      },
    ],
  };
};
