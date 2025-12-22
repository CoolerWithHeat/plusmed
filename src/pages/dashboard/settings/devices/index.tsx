import { Globe, Monitor, Trash2 } from "lucide-react";
import { Card } from "@/components";
import { DevicesService } from "@/services/_authenticated/devices";
import type { IDevice } from "@/types/_authentificated/devices";
import { ContentSection } from "../_components/content-section";

const { useFetchDevices } = new DevicesService();
export default function LinkedDevices() {
	const { data: devices, isLoading } = useFetchDevices();

	if (isLoading) return <div>Loading...</div>;

	const handleDelete = (id: number) => {
		console.log(id);
	};

	return (
		<ContentSection
			title="Registered User Devices"
			desc="View all registered devices and their details"
		>
			<Card className="overflow-hidden p-0">
				<div className="divide-y">
					{devices?.data?.map((device) => (
						<RegisteredDeviceCard
							key={device.id}
							{...device}
							onDelete={handleDelete}
						/>
					))}
				</div>
			</Card>
		</ContentSection>
	);
}

interface RegisteredDeviceCardProps extends IDevice {
	onDelete?: (id: number) => void;
}

function RegisteredDeviceCard({
	id,
	tokenDate,
	ip,
	browser,
	clientOS,
	onDelete,
}: RegisteredDeviceCardProps) {
	const formatDate = (date: string) => {
		const dateObj = new Date(date);
		return dateObj.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	return (
		<div className="flex items-center justify-between gap-4 py-3 px-4 border-b hover:bg-muted/50 transition-colors">
			<div className="flex items-center gap-3 flex-1 min-w-0">
				<Monitor className="h-4 w-4 text-muted-foreground shrink-0" />
				<div className="flex flex-col gap-0.5 min-w-0">
					<p className="text-sm font-medium truncate">{browser}</p>
					<div className="flex items-center gap-3 text-xs text-muted-foreground">
						<span className="flex items-center gap-1">
							<Globe className="h-3 w-3" />
							<span className="font-mono">{ip}</span>
						</span>
						{clientOS && <span>{clientOS}</span>}
					</div>
				</div>
			</div>

			<div className="flex items-center gap-3 shrink-0">
				<span className="text-xs text-muted-foreground whitespace-nowrap">
					{formatDate(tokenDate)}
				</span>
				<button
					type="button"
					onClick={() => onDelete?.(id)}
					className="p-1.5 hover:bg-destructive/10 hover:text-destructive rounded transition-colors"
					aria-label="Delete device"
				>
					<Trash2 className="h-4 w-4" />
				</button>
			</div>
		</div>
	);
}
