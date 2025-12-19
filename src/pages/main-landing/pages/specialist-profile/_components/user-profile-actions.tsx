import { PhoneIcon, Share2Icon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import CalendarIcon from "@/components/icons/calendar";
import MessageIcon from "@/components/icons/message";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-copy";
import { useDialogStore } from "../_store/dialog-store";
import CallDialog from "./call-dialog";

interface UserProfileActionsProps {
	onShare?: () => void;
	onMessage?: () => void;
	onBookAppointment?: () => void;
}

export default function UserProfileActions({
	onShare,
	onMessage,
	onBookAppointment,
}: UserProfileActionsProps) {
	const { copyToClipboard } = useClipboard();
	const location = useLocation();
	const navigate = useNavigate();
	const { openAppointmentDialog } = useDialogStore();

	const handleShare = () => {
		const fullUrl = `${window.location.origin}${location.pathname}${location.search}`;
		copyToClipboard(fullUrl, "landing-parts.doctor-profile.link-copied");
		onShare?.();
	};

	const handleMessage = () => {
		navigate("/dashboard/messages");
		onMessage?.();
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
				onClick={handleMessage}
			>
				<MessageIcon />
			</Button>
			<CallDialog>
				<Button
					size="icon-xl"
					className="bg-primary hover:bg-specialist-primary-hover rounded-xl"
				>
					<PhoneIcon className="fill-white" size={18} />
				</Button>
			</CallDialog>
			<Button
				size="icon-xl"
				className="bg-specialist-primary-light hover:bg-specialist-primary-light-hover text-primary rounded-xl"
				onClick={() => {
					openAppointmentDialog();
					onBookAppointment?.();
				}}
			>
				<CalendarIcon className="fill-primary" />
			</Button>
		</div>
	);
}
