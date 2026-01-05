import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useCallStartStore } from "../../components/common/call-specialities/call-store";
import PageWrapper from "../../components/common/page-wrapper";
import { FullScreenLoader } from "../../components/loader";
import { useBrowserSupport } from "../../config/socket";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { useLocale } from "../../hooks/use-locale";
import { useAuthStore } from "../../stores/auth-store";
import { getEncounterUrl } from "../../utils/token-service";

declare global {
	interface Window {
		JitsiMeetExternalAPI: any;
	}
}

const jitsiContainerId = "app-jitsi-platform";
const timeout: NodeJS.Timeout | null = null;

interface Props {
	isVideoConferenceWebApp?: boolean;
}

export default function VideoConference({
	isVideoConferenceWebApp = false,
}: Props) {
	const { currentCall } = useCallStartStore();
	const {
		auth: { user },
	} = useAuthStore();
	const { t } = useTranslation();
	const encounterUrl = getEncounterUrl();
	const [isClosed, setIsClosed] = useState(false);
	const [startCounter, setStartCounter] = useState(false);
	const [jitsi, setJitsi] = useState<any>(null);

	const { currentLanguage } = useLocale();
	const [loading, setLoading] = useState<boolean>(false);
	console.log(encounterUrl);

	const [time, setTime] = useState(moment.duration(0, "m"));

	const { client } = useStompSocket();
	const { isSupported } = useBrowserSupport();

	const loadJitsiScript = (): Promise<boolean> => {
		let resolveLoadJitsiScriptPromise!: (value: boolean) => void;

		const loadJitsiScriptPromise = new Promise<boolean>((resolve) => {
			resolveLoadJitsiScriptPromise = resolve;
		});

		const script = document.createElement("script");
		script.src = "https://meet.jit.si/external_api.js";
		script.async = true;
		script.onload = () => resolveLoadJitsiScriptPromise(true);

		document.body?.appendChild(script);

		return loadJitsiScriptPromise;
	};

	useEffect(() => {
		if (!isSupported) {
			toast.warning(t("browser_not_supported"));
		}
		if (!jitsi) {
			initialiseJitsi().then((response) => {
				console.log(response, "jitsi response");

				setJitsi(response);
			});
		}
	}, [jitsi]);

	const initialiseJitsi = async () => {
		if (!window.JitsiMeetExternalAPI) {
			await loadJitsiScript();
		}

		const roomName = encounterUrl?.split("/")[3];

		if (!roomName) {
			console.error("Invalid room name from encounterUrl");
			return;
		}

		const container = document.getElementById(jitsiContainerId);
		if (!container) {
			console.error("Jitsi container not found.");
			return;
		}

		const options = {
			parentNode: container,
			roomName,
			height: isVideoConferenceWebApp ? "95vh" : window?.innerHeight - 150,
			configOverwrite: {
				prejoinPageEnabled: false,
				startWithVideoMuted: user?.role === "patient",
				disableDeepLinking: true,
				disableInviteFunctions: true,
				prejoinConfig: {
					enabled: false,
				},
			},
			interfaceConfigOverwrite: {
				TOOLBAR_ALWAYS_VISIBLE: true,
				INITIAL_TOOLBAR_TIMEOUT: 2000,
				DISABLE_DOMINANT_SPEAKER_INDICATOR: true,
				HIDE_INVITE_MORE_HEADER: true,
			},
			userInfo: { displayName: user?.fullName },
			lang: currentLanguage,
		};
		const url = new URL(encounterUrl);
		const baseUrl = url.host;

		const jitsiApi = new window.JitsiMeetExternalAPI(baseUrl, options);

		setLoading(false);
		jitsiApi.addEventListener("videoConferenceJoined", () => {
			if (user?.role === "patient") {
				setTime(moment.duration(currentCall?.availableMinutes, "m"));
				setStartCounter(currentCall?.extendable ?? false);
			}
			sendJoinedJitsi();
		});

		jitsiApi.addEventListener("readyToClose", handleClose);
		return jitsiApi;
	};

	const handleClose = () => {
		if (!client?.connected) {
			return;
		}

		const content = JSON.stringify({
			action: CallTypes.endCall,
			appointmentId: currentCall?.appointmentId,
			callId: currentCall?.callId,
			patientId: currentCall?.patientId,
			doctorId: currentCall?.doctorId,
			endedBy: user?.id,
		});

		client.publish({
			destination: `/encounter`,
			body: content,
		});

		setStartCounter(false);
		setIsClosed(true);
	};

	const sendJoinedJitsi = () => {
		if (!client?.connected) return;

		const content = JSON.stringify({
			action: CallTypes.joinedJitsi,
			appointmentId: currentCall?.appointmentId,
			encounterUrl: currentCall?.encounterUrl,
			callId: currentCall?.callId,
			patientId: currentCall?.patientId,
			doctorId: currentCall?.doctorId,
		});

		client.publish({
			destination: `/encounter`,
			body: content,
		});
	};

	if (loading) {
		return <FullScreenLoader />;
	}

	return (
		<PageWrapper>
			{!isClosed && <div className="rounded" id={jitsiContainerId} />}
		</PageWrapper>
	);
}
