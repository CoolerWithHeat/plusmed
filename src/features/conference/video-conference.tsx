import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useCallStartStore } from "../../components/common/call-specialities/call-store";
import PageWrapper from "../../components/common/page-wrapper";
import { FullScreenLoader } from "../../components/loader";
import { CallTypes } from "../../enums/call-types";
import { useStompSocket } from "../../hooks/socket/use-general-socket";
import { useCheckBrowserSupport } from "../../hooks/use-browser-support";
import { useLocale } from "../../hooks/use-locale";
import { useAuthStore } from "../../stores/auth-store";
import { getEncounterUrl } from "../../utils/token-service";
import "./conference.css";

declare global {
	interface Window {
		JitsiMeetExternalAPI: any;
	}
}

const jitsiContainerId = "app-jitsi-platform";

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
	const [_startCounter, setStartCounter] = useState(false);
	const [jitsi, setJitsi] = useState<any>(null);

	const { currentLanguage } = useLocale();
	const [loading, setLoading] = useState<boolean>(false);

	const [_time, setTime] = useState(moment.duration(0, "m"));

	const { client } = useStompSocket();
	const { error } = useCheckBrowserSupport();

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
		if (error) {
			toast.error(error);
		}

		if (!jitsi) {
			initializeJitsi().then((response) => {
				console.log(response, "jitsi response");
				setJitsi(response);
			});
		}
	}, [jitsi]);

	const initializeJitsi = async () => {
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

		const height = isVideoConferenceWebApp
			? "95vh"
			: `${window.innerHeight - 150}px`;

		const url = new URL(encounterUrl);
		const baseUrl = url.host;

		const options = {
			parentNode: document.getElementById(jitsiContainerId)!,
			roomName,
			height,
			configOverwrite: {
				prejoinPageEnabled: false,
				startWithVideoMuted: user?.role === "patient",
				startWithAudioMuted: false,
				disableDeepLinking: true,
				disableInviteFunctions: true,
				fontFamily:
					"-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
				toolbarButtons: [
					"microphone",
					"camera",
					"closedcaptions",
					"desktop",
					"fullscreen",
					"fodeviceselection",
					"hangup",
					"profile",
					"chat",
					"recording",
					"livestreaming",
					"etherpad",
					"sharedvideo",
					"settings",
					"raisehand",
					"videoquality",
					"filmstrip",
					"invite",
					"feedback",
					"stats",
					"shortcuts",
					"tileview",
					"videobackgroundblur",
					"download",
					"help",
					"mute-everyone",
					"security",
				],
				filmStripOnly: false,
				prejoinConfig: { enabled: false },
				disableRemoteMute: true,
				enableNoAudioDetection: true,
				enableNoisyMicDetection: true,
			},
			interfaceConfigOverwrite: {
				TOOLBAR_ALWAYS_VISIBLE: true,
				INITIAL_TOOLBAR_TIMEOUT: 2000,
				DISABLE_DOMINANT_SPEAKER_INDICATOR: true,
				HIDE_INVITE_MORE_HEADER: true,
				MOBILE_APP_PROMO: false,
				SHOW_CHROME_EXTENSION_BANNER: false,
				SHOW_POWERED_BY: false,
				SHOW_JITSI_WATERMARK: false,
				SHOW_WATERMARK_FOR_GUESTS: false,
				TOOLBAR_BUTTONS: [
					"microphone",
					"camera",
					"closedcaptions",
					"desktop",
					"fullscreen",
					"fodeviceselection",
					"hangup",
					"profile",
					"chat",
					"recording",
					"livestreaming",
					"etherpad",
					"sharedvideo",
					"settings",
					"raisehand",
					"videoquality",
					"filmstrip",
					"invite",
					"feedback",
					"stats",
					"shortcuts",
					"tileview",
					"videobackgroundblur",
					"download",
					"help",
					"mute-everyone",
					"security",
				],
				VERTICAL_FILMSTRIP: false,
			},
			userInfo: {
				displayName: user?.fullName || t("anonymous_user"),
				email: user?.email,
			},
			lang: currentLanguage,
		};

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

	if (isClosed) {
		return (
			<div className="flex flex-col h-screen justify-center items-center">
				<p>{t("call_ended")}</p>
			</div>
		);
	}

	return (
		<PageWrapper>
			{!isClosed && <div className="rounded" id={jitsiContainerId} />}
		</PageWrapper>
	);
}
