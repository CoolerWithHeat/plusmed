import incomeCallRingtone from "@/assets/ringtones/income-ringtone.mp3";
import { PhoneIcon, VideoIcon } from "lucide-react";
import {
	type Dispatch,
	type MouseEvent,
	type SetStateAction,
	useCallback,
	useEffect,
	useRef,
} from "react";
import { useTranslation } from "react-i18next";
import {
	formatPhoneNumberIntl,
	isValidPhoneNumber,
} from "react-phone-number-input";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { useCallStartStore } from "./call-specialities/call-store";

interface Props {
	isCalling: boolean;
	setIsCalling: Dispatch<SetStateAction<boolean>>;
}

export default function IncomeCall({ isCalling, setIsCalling }: Props) {
	const callAudio = new Audio(incomeCallRingtone);
	const modalRef = useRef<HTMLDivElement>(null);

	const dragState = useRef({
		isDragging: false,
		startX: 0,
		startY: 0,
		translateX: 0,
		translateY: 0,
	});

	const { t } = useTranslation();

	const { currentCall } = useCallStartStore();

	const { client } = useStompSocket();

	useEffect(() => {
		callAudio.play();
		callAudio.loop = true;

		if (!client) return;
		if (currentCall?.action === CallTypes.startCall) {
			const content = JSON.stringify({
				action: CallTypes.arrivedCall,
				patientId: currentCall?.patientId,
				doctorId: currentCall?.doctorId,
				appointmentId: currentCall?.appointmentId,
				callId: currentCall?.callId,
			});

			client?.publish({
				destination: `/encounter`,
				body: content,
			});
		}
	}, [client]);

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

	function handleEndCall() {
		const content = JSON.stringify({
			action: CallTypes.missedCall,
			doctorId: currentCall?.doctorId,
			patientId: currentCall?.patientId,
			callId: currentCall?.callId,
			appointmentId: currentCall?.appointmentId,
		});
		client?.publish({
			destination: `/encounter`,
			body: content,
		});
		setIsCalling(false);
	}

	function handleAcceptCall() {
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
	}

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
						: "cursor-grab",
				)}
			>
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
						<VideoIcon className="h-5 w-5" />
					</div>
					<div>
						<h3 className="font-medium">{t("Video Call")}</h3>
						<p className="text-sm text-primary-foreground/80">
							{isCalling && t("Calling")}
						</p>
					</div>
				</div>
			</div>

			{/* Call Content */}
			<div className="p-4 bg-muted/50">
				<div className="text-center mb-6">
					<h4 className="text-lg font-semibold">
						{currentCall?.callerName || "Doctor"}
					</h4>
					<p className="text-sm text-muted-foreground mt-1">
						{`${isValidPhoneNumber(currentCall?.mobileNumber as string) ? formatPhoneNumberIntl(currentCall?.mobileNumber as string) : currentCall?.mobileNumber}`}
					</p>
				</div>

				{/* Call Controls */}
				<div className="flex flex-col gap-4">
					{/* Main Call Button */}
					<div className="flex justify-center">
						<Button
							onClick={handleEndCall}
							className="h-14 w-14 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-transform"
							size="icon"
						>
							<PhoneIcon className="h-6 w-6 rotate-135" />
							<span className="sr-only">{t("End call")}</span>
						</Button>

						<Button
							onClick={handleAcceptCall}
							className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 transition-transform"
							size="icon"
						>
							<PhoneIcon className="h-6 w-6 rotate-135" />
							<span className="sr-only">{t("Accept call")}</span>
						</Button>
					</div>
				</div>

				{/* Additional Info */}
				<div className="mt-6 text-center text-xs text-muted-foreground">
					<p>{t("Drag the header to move this window")}</p>
					<p>{t("Click the X button to cancel the call")}</p>
				</div>
			</div>
		</div>
	);
}
