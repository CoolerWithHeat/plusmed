import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CallTypes } from "../../../enums/call-types";
import { useStompSocket } from "../../../hooks/socket/use-general-socket";
import { useAuthStore } from "../../../stores/auth-store";
import type { StartCallResponse } from "../../../types/_authenticated/call";
import { setEncounterUrl } from "../../../utils/token-service";
import IncomeCall from "../income-call";
import { useCallStartStore } from "./call-store";

let callSubscription = null;
let doctorCallSubscription = null;

export default function GetDoctorCalls() {
	const { client } = useStompSocket();
	const navigate = useNavigate();
	const {
		auth: { user },
	} = useAuthStore();

	const { startCall, endCall } = useCallStartStore();
	const [isCalling, setIsCalling] = useState(false);

	function onClose() {
		setIsCalling(false);
	}

	useEffect(() => {
		if (!client?.connected) return;

		callSubscription = client.subscribe(
			`/topic/doctor-${user?.id}`,
			(message) => {
				const response = JSON.parse(message.body) as StartCallResponse;

				startCall(response);

				if (response.action === CallTypes.startCall && response.incomingCall) {
					setIsCalling(true);
				}

				if (response.action === CallTypes.missedCall) {
					onClose();
				}

				if (response.action === CallTypes.acceptedCall) {
					setEncounterUrl(response.encounterUrl);

					navigate("/doctor/consultation");
				}
			},
		);

		doctorCallSubscription = client.subscribe(
			`/topic/patient-${user?.id}`,
			(message) => {
				const response = JSON.parse(message.body) as StartCallResponse;

				startCall(response);

				if (response.action === CallTypes.startCall && response.incomingCall) {
					setIsCalling(true);
				}

				if (response.action === CallTypes.declineCall) {
					endCall();
					setIsCalling(false);
				}

				if (response.action === CallTypes.acceptedCall) {
					setEncounterUrl(response.encounterUrl);

					navigate("/doctor/consultation");
				}

				if (response.action === CallTypes.missedCall) {
					onClose();
				}
			},
		);
	}, [client]);

	return <IncomeCall setIsCalling={setIsCalling} isCalling={isCalling} />;
}
