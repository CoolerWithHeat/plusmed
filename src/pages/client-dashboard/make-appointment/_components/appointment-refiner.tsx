import type { TFunction } from "i18next";
import { Ban, CheckCircle, CheckCircle2, Clock, XCircle } from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";
import { AppointmentStatus } from "../_enums/appointment-status";

export const getStatusIcon = (status?: AppointmentStatus) => {
	if (!status) return null;

	switch (status) {
		case AppointmentStatus.PENDING:
			return <Clock className="w-4 h-4" />;
		case AppointmentStatus.APPROVED:
			return <CheckCircle2 className="w-4 h-4" />;
		case AppointmentStatus.REJECTED:
			return <XCircle className="w-4 h-4" />;
		case AppointmentStatus.CANCELED:
			return <Ban className="w-4 h-4" />;
		case AppointmentStatus.COMPLETE:
		case AppointmentStatus.COMPLETED:
		case AppointmentStatus.END_CALL:
			return <CheckCircle className="w-4 h-4" />;
		default:
			return null;
	}
};

export const getStatusBadgeClass = (status?: AppointmentStatus) => {
	switch (status) {
		case AppointmentStatus.COMPLETE:
		case AppointmentStatus.COMPLETED:
		case AppointmentStatus.END_CALL:
			return "bg-green-100 text-green-800";

		case AppointmentStatus.CANCELED:
		case AppointmentStatus.REJECTED:
			return "bg-red-100 text-red-800";

		case AppointmentStatus.PENDING:
		case AppointmentStatus.APPROVED:
			return "bg-yellow-100 text-yellow-800";

		default:
			return "bg-gray-100 text-gray-600";
	}
};

export interface TabConfig {
	label: string;
	value: AppointmentStatus;
}

const useTabConfigs = (t: TFunction): TabConfig[] => {
	return useMemo(
		() => [
			{
				label: t("dashboard.make-appointment.new-requests"),
				value: AppointmentStatus.PENDING,
			},
			{
				label: t("dashboard.make-appointment.upcoming"),
				value: AppointmentStatus.APPROVED,
			},
			{
				label: t("dashboard.make-appointment.rejected"),
				value: AppointmentStatus.REJECTED,
			},
			{
				label: t("dashboard.make-appointment.cancelled"),
				value: AppointmentStatus.CANCELED,
			},
			{
				label: t("dashboard.make-appointment.past"),
				value: AppointmentStatus.COMPLETE,
			},
		],
		[t],
	);
};

interface AppointmentRefinerProps {
	selectedTab?: AppointmentStatus;
	defaultTab?: AppointmentStatus;
	onTabChange?: (tabValue: AppointmentStatus) => void;
}

const AppointmentRefiner: React.FC<AppointmentRefinerProps> = ({
	selectedTab,
	defaultTab,
	onTabChange,
}) => {
	const { t } = useTranslation();
	const tabConfigs = useTabConfigs(t);
	const isMobile = useIsMobile();

	const [activeTab, setActiveTab] = useState<AppointmentStatus>(
		selectedTab || defaultTab || tabConfigs[0]?.value,
	);

	const tabsContainerRef = useRef<HTMLDivElement>(null);
	const tabButtonRefs = useRef<
		Partial<Record<AppointmentStatus, HTMLButtonElement | null>>
	>({});

	const [activeTabIndicatorStyle, setActiveTabIndicatorStyle] = useState({
		width: 0,
		left: 0,
	});

	useEffect(() => {
		if (
			tabConfigs.length > 0 &&
			!tabConfigs.find((tab) => tab.value === activeTab)
		) {
			setActiveTab(tabConfigs[0].value);
		}
	}, [tabConfigs, activeTab]);

	useEffect(() => {
		if (selectedTab && selectedTab !== activeTab) {
			setActiveTab(selectedTab);
		}
	}, [selectedTab, activeTab]);

	useEffect(() => {
		if (isMobile) return;

		const activeTabButton = tabButtonRefs.current[activeTab];
		if (activeTabButton) {
			const updateIndicator = () => {
				setActiveTabIndicatorStyle({
					width: activeTabButton.offsetWidth,
					left: activeTabButton.offsetLeft,
				});
			};

			updateIndicator();
			window.addEventListener("resize", updateIndicator);
			return () => window.removeEventListener("resize", updateIndicator);
		}
	}, [activeTab, tabConfigs, isMobile]);

	const handleTabClick = (tabValue: AppointmentStatus) => {
		setActiveTab(tabValue);
		onTabChange?.(tabValue);
	};

	if (isMobile) {
		return (
			<div className="space-y-4">
				<Select
					value={activeTab}
					onValueChange={(v) => handleTabClick(v as AppointmentStatus)}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Select appointment status" />
					</SelectTrigger>
					<SelectContent>
						{tabConfigs.map((tab) => (
							<SelectItem key={tab.value} value={tab.value}>
								<div className="flex items-center gap-2">
									{getStatusIcon(tab.value)}
									<span>{tab.label}</span>
								</div>
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<div
				ref={tabsContainerRef}
				className="relative flex gap-1 bg-gray-100 rounded-xl p-1 w-fit dark:bg-gray-800"
			>
				<div
					className="absolute top-1 h-[calc(100%-0.5rem)] bg-background rounded-lg transition-all duration-300 dark:bg-gray-600"
					style={{
						width: activeTabIndicatorStyle.width,
						left: activeTabIndicatorStyle.left,
					}}
				/>

				{tabConfigs.map((tab) => (
					<button
						type="button"
						key={tab.value}
						ref={(element) => {
							tabButtonRefs.current[tab.value] = element;
						}}
						onClick={() => handleTabClick(tab.value)}
						className={`
              relative px-5 py-2 text-sm whitespace-nowrap transition-colors duration-300 flex items-center gap-2
              ${activeTab === tab.value ? "text-black dark:text-white" : "text-gray-500 dark:text-gray-400"}
            `}
					>
						{tab.label}
					</button>
				))}
			</div>
		</div>
	);
};

export default AppointmentRefiner;
