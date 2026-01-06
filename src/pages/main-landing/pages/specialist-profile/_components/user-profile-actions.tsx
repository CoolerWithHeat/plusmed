import { PhoneIcon, Share2Icon } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import CalendarIcon from "@/components/icons/calendar";
import MessageIcon from "@/components/icons/message";
import { Button } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-copy";
import { useAuthStore } from "@/stores/auth-store";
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
  const {
    auth: { isAuthenticated },
  } = useAuthStore();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleShare = () => {
    const fullUrl = `${window.location.origin}${location.pathname}${location.search}`;
    copyToClipboard(fullUrl, "landing-parts.doctor-profile.link-copied");
    onShare?.();
  };

  const handleMessage = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    navigate("/dashboard/messages");
    onMessage?.();
  };

  const handleCall = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault();
      e.stopPropagation();
      setShowAuthModal(true);
      return false;
    }
  };

  const handleBookAppointment = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    openAppointmentDialog();
    onBookAppointment?.();
  };

  return (
    <>
      <div className="grid grid-cols-5 gap-x-1 mt-10 ">
        <Button
          size="icon-xl"
          className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
          onClick={handleShare}
        >
          <Share2Icon />
        </Button>
        <Button
          size="icon-xl"
          className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
          onClick={handleMessage}
        >
          <MessageIcon />
        </Button>
        {isAuthenticated ? (
          <CallDialog>
            <Button
              size="icon-xl"
              className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
            >
              <PhoneIcon className="fill-white" size={18} />
            </Button>
          </CallDialog>
        ) : (
          <Button
            size="icon-xl"
            className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
            onClick={handleCall}
          >
            <PhoneIcon className="fill-white" size={18} />
          </Button>
        )}
        <Button
          size="icon-xl"
          className="col-span-1 bg-specialist-primary-light hover:bg-specialist-primary-light-hover text-primary rounded-xl"
          onClick={handleBookAppointment}
        >
          <CalendarIcon className="fill-primary" />
        </Button>
      </div>
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </>
  );
}
