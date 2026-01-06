/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: <explanation> */
import { useCallback, useState } from "react";

export const useCheckBrowserSupport = () => {
	const [isBrowserSupported, setIsBrowserSupported] = useState<boolean | null>(
		null,
	);
	const [isChecking, setIsChecking] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const checkBrowserSupport = useCallback(async (): Promise<boolean> => {
		setIsChecking(true);
		setError(null);

		// Check basic media devices support
		if (!("mediaDevices" in navigator)) {
			const errorMsg = "Browser does not support media devices.";
			setError(errorMsg);
			setIsBrowserSupported(false);
			setIsChecking(false);
			return false;
		}

		if (!("getUserMedia" in navigator.mediaDevices)) {
			const errorMsg = "Browser does not support getUserMedia API.";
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
				const errorMsg = "No audio or video input devices found.";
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
					"No camera or microphone found. Please connect a device and try again.";
			} else if (
				error.name === "NotAllowedError" ||
				error.name === "PermissionDeniedError"
			) {
				errorMsg =
					"Permission denied. Please allow camera and microphone access to use video calls.";
			} else if (
				error.name === "NotReadableError" ||
				error.name === "TrackStartError"
			) {
				errorMsg = "Camera or microphone is already in use by another application.";
			} else if (error.name === "OverconstrainedError") {
				errorMsg = "Cannot satisfy the requested video constraints.";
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
