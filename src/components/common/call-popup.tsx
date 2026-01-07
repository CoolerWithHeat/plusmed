import { PhoneIcon, VideoIcon, XIcon } from "lucide-react";
import {
  type MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { cn } from "../../lib/utils";
import type { Doctor } from "../../types/doctor";
import { Button } from "../ui/button";
import { useCallStartStore } from "./call-specialities/call-store";

interface Props {
  doctorInfo: Doctor;
  onClose: () => void;
  onStartCall?: () => void;
}

export default function CallPopup({ doctorInfo, onClose, onStartCall }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [callStarted, setCallStarted] = useState(false);
  const { setIsCalling, endCall, currentCall, isCalling } = useCallStartStore();

  console.log(doctorInfo, "doctorInfo in call popup");

  const dragState = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    translateX: 0,
    translateY: 0,
  });

  const { client } = useStompSocket();

  const doctorImage = doctorInfo?.profileImageUrl || "/placeholder-doctor.png";

  // Initial position (top-right)
  useEffect(() => {
    const updatePosition = () => {
      if (modalRef.current) {
        const x = window.innerWidth - modalRef.current.offsetWidth - 20;
        const y = 20;

        modalRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        dragState.current.translateX = x;
        dragState.current.translateY = y;
      }
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  const handleMouseDown = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-draggable]")) {
      e.preventDefault();

      dragState.current = {
        ...dragState.current,
        isDragging: true,
        startX: e.clientX - dragState.current.translateX,
        startY: e.clientY - dragState.current.translateY,
      };

      // Add global mouse listeners
      document.addEventListener("mousemove", handleMouseMove as any);
      document.addEventListener("mouseup", handleMouseUp);
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.current.isDragging || !modalRef.current) return;

    const translateX = e.clientX - dragState.current.startX;
    const translateY = e.clientY - dragState.current.startY;

    // Use translate3d for GPU acceleration
    modalRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;

    dragState.current.translateX = translateX;
    dragState.current.translateY = translateY;
  }, []);

  const handleMouseUp = useCallback(() => {
    if (dragState.current.isDragging) {
      dragState.current.isDragging = false;

      // Remove global listeners
      document.removeEventListener("mousemove", handleMouseMove as any);
      document.removeEventListener("mouseup", handleMouseUp as any);
    }
  }, []);

  // Clean up
  useEffect(() => {
    return () => {
      document.removeEventListener("mousemove", handleMouseMove as any);
      document.removeEventListener("mouseup", handleMouseUp as any);
    };
  }, []);

  const handleStartCall = () => {
    setCallStarted(true);
    console.log("in come call clicked", onStartCall);

    if (onStartCall) onStartCall();
  };

  const handleEndCall = () => {
    setCallStarted(false);
    onDeclineCall();
  };

  const onDeclineCall = () => {
    const content = JSON.stringify({
      action: CallTypes.declineCall,
      patientId: currentCall?.patientId,
      doctorId: currentCall?.doctorId,
      appointmentId: currentCall?.appointmentId,
      callId: currentCall?.callId,
    });

    client?.publish({
      destination: `/encounter`,
      body: content,
    });

    endCall();
    setIsCalling(false);
  };

  useEffect(() => {
    if (!isCalling) {
      setCallStarted(false);
    }
  }, [isCalling]);

  return (
    <div
      ref={modalRef}
      className="fixed z-50 bg-background border border-border shadow-2xl rounded-xl overflow-hidden w-[320px] will-change-transform"
      style={{
        top: 0,
        left: 0,
        pointerEvents: "auto",
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header - Draggable area */}
      <div
        data-draggable
        className={cn(
          "bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between select-none",
          dragState.current.isDragging
            ? "cursor-grabbing active:cursor-grabbing"
            : "cursor-grab"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <VideoIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-medium">Video Call</h3>
            <p className="text-sm text-primary-foreground/80">
              {callStarted && "Connected"}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 hover:bg-primary-foreground/20"
          onClick={onClose}
        >
          <XIcon className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      </div>

      {/* Call Content */}
      <div className="p-4 bg-muted/50">
        <div className="text-center mb-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center">
            <img
              src={doctorImage}
              alt={doctorInfo?.fullName}
              className="w-20 h-25 rounded-xl object-cover flex-shrink-0 shadow-sm"
            />
          </div>
          <h4 className="text-lg font-semibold">
            {doctorInfo.fullName || "Doctor"}
          </h4>
          <p className="text-sm text-muted-foreground mt-1">
            {doctorInfo.speciality?.[0] || "General Physician"}
          </p>
          {!callStarted && (
            <p className="text-sm text-muted-foreground mt-2">
              Ready to start video call
            </p>
          )}
        </div>

        {/* Call Controls */}
        <div className="flex flex-col gap-4">
          {/* Main Call Button */}
          <div className="flex justify-center">
            {!callStarted && !currentCall && !isCalling ? (
              <Button
                onClick={handleStartCall}
                className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 transition-transform"
                size="icon"
              >
                <PhoneIcon className="h-6 w-6" />
                <span className="sr-only">Start Call</span>
              </Button>
            ) : (
              <Button
                onClick={handleEndCall}
                className="h-14 w-14 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-transform"
                size="icon"
              >
                <PhoneIcon className="h-6 w-6 rotate-135" />
                <span className="sr-only">End Call</span>
              </Button>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>Drag the header to move this window</p>
          <p>Click the X button to cancel the call</p>
        </div>
      </div>
    </div>
  );
}
