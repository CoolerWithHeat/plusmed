declare global {
	interface Window {
		JitsiMeetExternalAPI: any;
	}
}

export default function VidoeConfirence() {
	const loadJitsiScript = () => {
		let resolveLoadJitsiScriptPromise = null;

		const loadJitsiScriptPromise = new Promise((resolve) => {
			resolveLoadJitsiScriptPromise = resolve;
		});

		const script = document.createElement("script");
		script.src = "https://meet.jit.si/external_api.js";
		script.async = true;
		script.onload = () => resolveLoadJitsiScriptPromise(true);
		document?.body?.appendChild(script);

		return loadJitsiScriptPromise;
	};

	const initialiseJitsi = async () => {
		if (!window.JitsiMeetExternalAPI) {
			await loadJitsiScript();
		}

		const { fullName, encounterUrl, role } = getUserCredentials();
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
			height: VideoConferenceWebApp ? "95vh" : window?.innerHeight - 150,
			configOverwrite: {
				prejoinPageEnabled: false,
				startWithVideoMuted: role === roles.patient,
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
			userInfo: { displayName: fullName },
			lang: currentLang,
		};
		const url = new URL(encounterUrl);
		const baseUrl = url.host;

		const jitsiApi = new window.JitsiMeetExternalAPI(baseUrl, options);

		setLoading(false);
		jitsiApi.addEventListener("videoConferenceJoined", () => {
			if (role === roles.patient) {
				setTime(moment.duration(callCredentials.availableMinutes, "m"));
				setStartCounter(callCredentials.extendable);
			}
			sendJoinedJitsi();
		});

		jitsiApi.addEventListener("readyToClose", handleClose);
		return jitsiApi;
	};

	return <div>VidoeConfirence</div>;
}
