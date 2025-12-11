<<<<<<< HEAD
import { MessageCircleMore, Phone, Share2 } from "lucide-react";
=======
import { CalendarDays, MessageCircleMore, Phone, Share2 } from "lucide-react";
import { useLocation } from "react-router-dom";
>>>>>>> 296fba0eb6d7632809d8fc4464681e774da054e7
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-copy";
import CallDialog from "./call-dialog";
import Calendar from "@/components/icons/calendar";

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
		copyToClipboard(
			location.pathname,
			"landing-parts.doctor-profile.link-copied",
		);
		onShare?.();
	};

<<<<<<< HEAD
  return (
    <div className="grid grid-cols-4 gap-2 mt-10">
      <Button
        size="icon-xl"
        className="bg-primary hover:bg-sp-primary-hover rounded-xl"
        onClick={handleShare}
      >
        <Share2 className="w-5 h-5" />
      </Button>
      <Button
        size="icon-xl"
        className="bg-primary hover:bg-sp-primary-hover rounded-xl"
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
          size="icon-xl"
          className="bg-primary hover:bg-sp-primary-hover rounded-xl"
        >
          <Phone className="w-5 h-5" />
        </Button>
      </CallDialog>
      <Button
        size="icon-xl"
        className="bg-sp-primary-light hover:bg-sp-primary-light-hover text-primary rounded-xl"
        onClick={onBookAppointment}
      >
        <Calendar />
      </Button>
    </div>
  );
=======
	return (
		<div className="grid grid-cols-4 gap-2 mt-10">
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-sp-primary-hover rounded-xl"
				onClick={handleShare}
			>
				<Share2 className="w-5 h-5" />
			</Button>
			<Button
				size="icon-xl"
				className="bg-primary hover:bg-sp-primary-hover rounded-xl"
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
					size="icon-xl"
					className="bg-primary hover:bg-sp-primary-hover rounded-xl"
				>
					<Phone className="w-5 h-5" />
				</Button>
			</CallDialog>
			<Button
				size="icon-xl"
				className="bg-sp-primary-light hover:bg-sp-primary-light-hover text-primary rounded-xl"
				onClick={onBookAppointment}
			>
				<CalendarDays className="w-5 h-5" />
			</Button>
		</div>
	);
>>>>>>> 296fba0eb6d7632809d8fc4464681e774da054e7
}
