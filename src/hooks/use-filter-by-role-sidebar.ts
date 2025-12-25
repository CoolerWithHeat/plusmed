import { sidebarData } from "@/components/layout/main-dashboard/data/sidebar-data";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useTranslation } from "react-i18next";

const { getUserInfo } = new TempRegisteredUserStorage();

export const useFilterByRoleSidebarData = () => {
	const { t } = useTranslation();
	const sidebarNavigationItems = sidebarData(t);

	const role = getUserInfo()?.role;

	const filteredData = sidebarNavigationItems.navGroups
		.map((nav) => {
			const filteredItems = nav.items
				.map((item) => {
					const hasAccess = !item.roles || item.roles.includes(role as string);

					if (!hasAccess) return null;

					// if children exist → filter them
					if (item.children?.length) {
						const filteredChildren = item.children.filter(
							(child) => !child.roles || child.roles.includes(role as string),
						);

						if (!filteredChildren.length) return null;

						return {
							...item,
							children: filteredChildren,
						};
					}

					return item;
				})
				.filter(Boolean);

			if (!filteredItems.length) return null;

			return {
				...nav,
				items: filteredItems,
			};
		})
		.filter(Boolean);

	return filteredData;
};
