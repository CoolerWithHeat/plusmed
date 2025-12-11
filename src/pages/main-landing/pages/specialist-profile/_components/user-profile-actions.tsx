import { Button } from "@/components/ui/button";
import {
	CalendarDays,
	MessageCircleMore,
	Phone,
	Share2
} from "lucide-react";
import CallDialog from "./call-dialog";

interface UserProfileActionsProps {
	onShare?: () => void;
	onMessage?: () => void;
	onBookAppointment?: () => void;
	doctorName?: string;
	doctorImage?: string;
	specializations?: string[];
	experience?: string;
}

export default function UserProfileActions({
	onShare,
	onMessage,
	onBookAppointment,
	doctorName,
	doctorImage,
	specializations,
	experience,
}: UserProfileActionsProps) {
	return (
		<div className="grid grid-cols-4 gap-2 mt-10">
			<Button
				size="icon"
				className="!bg-primary hover:!bg-[#b11f37] rounded-xl h-12 w-14"
				onClick={onShare}
			>
				<Share2 className="w-5 h-5" />
			</Button>
			<Button
				size="icon"
				className="!bg-primary hover:!bg-[#b11f37] rounded-xl h-12 w-14"
				onClick={onMessage}
			>
				<MessageCircleMore className="w-5 h-5" />
			</Button>
			<CallDialog
				doctorName={doctorName}
				doctorImage={doctorImage}
				specializations={specializations}
				experience={experience}
			>
				<Button
					size="icon"
					className="!bg-primary hover:!bg-[#b11f37] rounded-xl h-12 w-14"
				>
					<Phone className="w-5 h-5" />
				</Button>
			</CallDialog>
			<Button
				size="icon"
				className="!bg-[#E90D3326] hover:!bg-[#bd263f26] text-primary rounded-xl h-12 w-14"
				onClick={onBookAppointment}
			>
				<CalendarDays className="w-7 h-7" />
			</Button>
		</div>
	);
}
