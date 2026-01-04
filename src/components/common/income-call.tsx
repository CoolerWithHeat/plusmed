import incomeCallRingtone from "@/assets/ringtones/income-ringtone.mp3";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useCallStartStore } from "./call-specialities/call-store";

interface Props {
	isCalling: boolean;
}

export default function IncomeCall({ isCalling }: Props) {
	const callAudio = new Audio(incomeCallRingtone);
	const { t } = useTranslation();

	const { currentCall } = useCallStartStore();

	const { client } = useStompSocket();

	useEffect(() => {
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
	}, []);

	return (
		<Dialog open={isCalling}>
			<DialogContent showCloseButton={false}>
				{currentCall?.action === CallTypes.startCall && (
					<DialogHeader>
						<DialogTitle>{t("call.startCall")}</DialogTitle>
					</DialogHeader>
				)}
			</DialogContent>
		</Dialog>
	);
}
