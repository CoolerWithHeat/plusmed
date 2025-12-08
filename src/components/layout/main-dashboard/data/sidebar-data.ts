import {
	LayoutDashboard,
	ListTodo,
	MessagesSquare,
	Package,
	Users,
} from "lucide-react";
import { type SidebarData } from "../nav-item";

export const sidebarData: SidebarData = {
	navGroups: [
		{
			title: ".",
			items: [
				{
					title: "Bosh sahifa",
					url: "/home-page",
					icon: LayoutDashboard,
				},
				{
					title: "Qabulga yozilish",
					url: "/tasks",
					icon: ListTodo,
				},
				{
					title: "Mening kartalarim",
				    url: "/credit-cards",
					icon: Package,
				},
				{
					title: "Mening qabullarim",
					url: "/chats",
					badge: "3",
					icon: MessagesSquare,
				},
				{
					title: "To'lovlar tarixi",
					url: "/users",
					icon: Users,
				},
					{
					title: "Mening hujjatlarim",
					url: "/users",
					icon: Users,
				},
					{
					title: "Mening retseptlarim",
					url: "/prescriptions",
					icon: Users,
				},
					{
					title: "Sozlamalar",
					url: "/settings-sidebar",
					icon: Users,
				},
			],
		},
	],
};
