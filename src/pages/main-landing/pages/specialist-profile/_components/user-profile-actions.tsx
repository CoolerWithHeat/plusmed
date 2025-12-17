import { PhoneIcon, Share2Icon } from "lucide-react";
import { useLocation } from "react-router-dom";
import CalendarIcon from "@/components/icons/calendar";
import MessageIcon from "@/components/icons/message";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-copy";
import AppointmentDialog from "./appointment-dialog";
import CallDialog from "./call-dialog";

interface UserProfileActionsProps {
	onShare?: () => void;
	onMessage?: () => void;
	onBookAppointment?: () => void;
	doctorName?: string;
	doctorImage?: string;
	specializations?: string[];
	experience?: string;
	rating?: number;
	consultationPrice?: string;
}

export default function UserProfileActions({
	onShare,
	onMessage,
	onBookAppointment,
	doctorName,
	doctorImage,
	specializations,
	experience,
	rating,
	consultationPrice,
}: UserProfileActionsProps) {
	const { copyToClipboard } = useClipboard();
	const location = useLocation();

	const handleShare = () => {
		const fullUrl = `${window.location.origin}${location.pathname}${location.search}`;
		copyToClipboard(fullUrl, "landing-parts.doctor-profile.link-copied");
		onShare?.();
	};

	return (
		<div className="grid grid-cols-4 mt-10">
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-specialist-primary-hover rounded-xl"
				onClick={handleShare}
			>
				<Share2Icon />
			</Button>
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-specialist-primary-hover rounded-xl"
				onClick={onMessage}
			>
				<MessageIcon />
			</Button>
			<CallDialog
				doctorName={doctorName}
				doctorImage={doctorImage}
				specializations={specializations}
				experience={experience}
			>
				<Button
					size="icon-xl"
					className="bg-primary hover:bg-specialist-primary-hover rounded-xl"
				>
					<PhoneIcon className="fill-white" size={18} />
				</Button>
			</CallDialog>
			<AppointmentDialog
				doctorName={doctorName}
				doctorImage={doctorImage}
				specializations={specializations}
				experience={experience}
				rating={rating}
				consultationPrice={consultationPrice}
			>
				<Button
					size="icon-xl"
					className="bg-specialist-primary-light hover:bg-specialist-primary-light-hover text-primary rounded-xl"
					onClick={onBookAppointment}
				>
					<CalendarIcon className="fill-primary" />
				</Button>
			</AppointmentDialog>
		</div>
	);
}
