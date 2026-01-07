/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: <explanation> */
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

export const useCheckBrowserSupport = () => {
	const [isBrowserSupported, setIsBrowserSupported] = useState<boolean | null>(
		null,
	);
	const [isChecking, setIsChecking] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const {t} = useTranslation("errors.browser-check-support");
	const checkBrowserSupport = useCallback(async (): Promise<boolean> => {
		setIsChecking(true);
		setError(null);

		// Check basic media devices support
		if (!("mediaDevices" in navigator)) {
			const errorMsg = t("browser_not_support_media");
			setError(errorMsg);
			setIsBrowserSupported(false);
			setIsChecking(false);
			return false;
		}

		if (!("getUserMedia" in navigator.mediaDevices)) {
			const errorMsg = t("browser_not_support_getUserMedia");
			setError(errorMsg);
			setIsBrowserSupported(false);
			setIsChecking(false);
			return false;
		}

		try {
			// Check for specific permissions and hardware
			const devices = await navigator.mediaDevices.enumerateDevices();
			const hasAudioInput = devices.some((device) => device.kind === "audioinput");
			const hasVideoInput = devices.some((device) => device.kind === "videoinput");

			if (!hasAudioInput && !hasVideoInput) {
				const errorMsg = t("no_audio_or_video_input_devices");
				setError(errorMsg);
				setIsBrowserSupported(false);
				setIsChecking(false);
				return false;
			}

			// Request access to test permissions
			const constraints: MediaStreamConstraints = {
				audio: hasAudioInput,
				video: hasVideoInput
					? {
							width: { ideal: 1280 },
							height: { ideal: 720 },
						}
					: false,
			};

			const stream = await navigator.mediaDevices.getUserMedia(constraints);
			const isSupported = stream.active;

			stream.getTracks().forEach((track) => track.stop());

			setIsBrowserSupported(isSupported);
			setIsChecking(false);

			return isSupported;
		} catch (err) {
			const error = err as Error;
			let errorMsg = `Error accessing media devices: ${error.message}`;

			// Provide more user-friendly error messages
			if (
				error.name === "NotFoundError" ||
				error.name === "DevicesNotFoundError"
			) {
				errorMsg =
					t("no_camera_or_microphone_found");
			} else if (
				error.name === "NotAllowedError" ||
				error.name === "PermissionDeniedError"
			) {
				errorMsg =
					t("permission_denied");
			} else if (
				error.name === "NotReadableError" ||
				error.name === "TrackStartError"
			) {
				errorMsg = t("camera_or_microphone_in_use");
			} else if (error.name === "OverconstrainedError") {
				errorMsg = t("cannot_satisfy_video_constraints");
			}

			setError(errorMsg);
			setIsBrowserSupported(false);
			setIsChecking(false);
			return false;
		}
	}, []);

	const resetState = useCallback(() => {
		setIsBrowserSupported(null);
		setError(null);
		setIsChecking(false);
	}, []);

	return {
		// State
		isBrowserSupported,
		isChecking,
		error,

		// Actions
		checkBrowserSupport,
		resetState,

		// Convenience helpers
		isReadyToCheck:
			typeof window !== "undefined" &&
			"navigator" in window &&
			"mediaDevices" in navigator,
	};
};
