import { MessageCircleMore, Phone, Share2 } from "lucide-react";
import { useLocation } from "react-router-dom";
import CalendarIcon from "@/components/icons/calendar";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-copy";
import CallDialog from "./call-dialog";
import ShareIcon from "@/components/icons/share";
import MessageIcon from "@/components/icons/message";
import CollIcon from "@/components/icons/coll";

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
	const { copyToClipboard } = useClipboard();
	const location = useLocation();

	const handleShare = () => {
		const fullUrl = `${window.location.origin}${location.pathname}${location.search}`;
		copyToClipboard(
			fullUrl,
			"landing-parts.doctor-profile.link-copied",
		);
		onShare?.();
	};

	return (
		<div className="grid grid-cols-4 gap-2 mt-10">
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-sp-primary-hover rounded-xl"
				onClick={handleShare}
			>
				<ShareIcon />
			</Button>
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-sp-primary-hover rounded-xl"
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
					className="bg-primary hover:bg-sp-primary-hover rounded-xl"
				>
					<CollIcon />
				</Button>
			</CallDialog>
			<Button
				size="icon-xl"
				className="bg-sp-primary-light hover:bg-sp-primary-light-hover text-primary rounded-xl"
				onClick={onBookAppointment}
			>
				<CalendarIcon />
			</Button>
		</div>
	);
}
