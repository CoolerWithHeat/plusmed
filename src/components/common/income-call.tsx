import { PhoneIcon, VideoIcon, X } from "lucide-react";
import { type MouseEvent, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  formatPhoneNumberIntl,
  isValidPhoneNumber,
} from "react-phone-number-input";
import incomeCallRingtone from "@/assets/ringtones/income-ringtone.mp3";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { useCallStartStore } from "./call-specialities/call-store";

export default function IncomeCall() {
  // Store Audio instance in ref to avoid recreating on every render
  const callAudioRef = useRef<HTMLAudioElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const dragState = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    translateX: 0,
    translateY: 0,
  });

  const { t } = useTranslation();
  const { currentCall, isCalling, setIsCalling, endCall } = useCallStartStore();
  const { client } = useStompSocket();

  // Initialize audio and handle call logic
  useEffect(() => {
    if (!isCalling) {
      // Stop audio when not calling
      if (callAudioRef.current) {
        callAudioRef.current.pause();
        callAudioRef.current.currentTime = 0;
      }
      return;
    }

    // Initialize audio when call starts
    if (!callAudioRef.current) {
      callAudioRef.current = new Audio(incomeCallRingtone);
      callAudioRef.current.loop = true;
    }

    // Play audio
    callAudioRef.current.play().catch((error) => {
      console.error("Error playing ringtone:", error);
    });

    // Send arrived call notification
    if (client && currentCall?.action === CallTypes.startCall) {
      const content = JSON.stringify({
        action: CallTypes.arrivedCall,
        patientId: currentCall?.patientId,
        doctorId: currentCall?.doctorId,
        appointmentId: currentCall?.appointmentId,
        callId: currentCall?.callId,
      });

      client.publish({
        destination: `/encounter`,
        body: content,
      });
    }

    // Cleanup function to pause audio when component unmounts
    return () => {
      if (callAudioRef.current) {
        callAudioRef.current.pause();
        callAudioRef.current.currentTime = 0;
      }
    };
  }, [isCalling, client, currentCall]); // Added isCalling as dependency

  // Initial position (top-right)
  useEffect(() => {
    if (!isCalling) return;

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
  }, [isCalling]); // Only position when calling

  const handleMouseDown = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-draggable]")) {
      e.preventDefault();

      dragState.current = {
        ...dragState.current,
        isDragging: true,
        startX: e.clientX - dragState.current.translateX,
        startY: e.clientY - dragState.current.translateY,
      };

      document.addEventListener("mousemove", handleMouseMove as any);
      document.addEventListener("mouseup", handleMouseUp);
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.current.isDragging || !modalRef.current) return;

    const translateX = e.clientX - dragState.current.startX;
    const translateY = e.clientY - dragState.current.startY;

    modalRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;

    dragState.current.translateX = translateX;
    dragState.current.translateY = translateY;
  }, []);

  const handleMouseUp = useCallback(() => {
    if (dragState.current.isDragging) {
      dragState.current.isDragging = false;
      document.removeEventListener("mousemove", handleMouseMove as any);
      document.removeEventListener("mouseup", handleMouseUp as any);
    }
  }, []);

  function handleEndCall() {
    // Stop audio
    if (callAudioRef.current) {
      callAudioRef.current.pause();
      callAudioRef.current.currentTime = 0;
    }

    // Send missed call notification
    if (client && currentCall) {
      const content = JSON.stringify({
        action: CallTypes.missedCall,
        doctorId: currentCall?.doctorId,
        patientId: currentCall?.patientId,
        callId: currentCall?.callId,
        appointmentId: currentCall?.appointmentId,
      });
      client.publish({
        destination: `/encounter`,
        body: content,
      });
    }

    setIsCalling(false);
    endCall();
  }

  function handleAcceptCall() {
    // Stop audio
    if (callAudioRef.current) {
      callAudioRef.current.pause();
      callAudioRef.current.currentTime = 0;
    }

    // Send accepted call notification
    if (!client || !currentCall) return;

    const endPoint = currentCall?.encounterUrl
      ? "/encounter"
      : "/instantencounter";

    const content = JSON.stringify({
      action: CallTypes.acceptedCall,
      patientId: currentCall.patientId,
      doctorId: currentCall.doctorId,
      appointmentId: currentCall.appointmentId,
      callId: currentCall.callId,
    });

    client.publish({
      destination: endPoint,
      body: content,
    });

    // Close the income call modal
    setIsCalling(false);
  }

  // Only render when isCalling is true
  if (!isCalling) return null;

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
            <h3 className="font-medium">{t("Video Call")}</h3>
            <p className="text-sm text-primary-foreground/80">
              {t("Incoming Call")}
            </p>
          </div>
        </div>

        {/* Close Button */}
        <Button
          onClick={handleEndCall}
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full hover:bg-primary-foreground/20 text-primary-foreground shrink-0 transition-colors"
          aria-label={t("Close")}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Call Content */}
      <div className="p-4 bg-muted/50">
        <div className="text-center mb-6">
          <h4 className="text-lg font-semibold">
            {currentCall?.callerName || "Doctor"}
          </h4>
          <p className="text-sm text-muted-foreground mt-1">
            {`${
              isValidPhoneNumber(currentCall?.mobileNumber as string)
                ? formatPhoneNumberIntl(currentCall?.mobileNumber as string)
                : currentCall?.mobileNumber
            }`}
          </p>
        </div>

        {/* Call Controls */}
        <div className="flex flex-col gap-4">
          {/* Main Call Button */}
          <div className="flex justify-center gap-4">
            <Button
              onClick={handleEndCall}
              className="h-14 w-14 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-transform"
              size="icon"
            >
              <PhoneIcon className="h-6 w-6 rotate-180" />
              <span className="sr-only">{t("Decline")}</span>
            </Button>

            <Button
              onClick={handleAcceptCall}
              className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 transition-transform"
              size="icon"
            >
              <PhoneIcon className="h-6 w-6" />
              <span className="sr-only">{t("Accept")}</span>
            </Button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>{t("Drag the header to move this window")}</p>
          <p>{t("Click the buttons to accept or decline the call")}</p>
        </div>
      </div>
    </div>
  );
}
