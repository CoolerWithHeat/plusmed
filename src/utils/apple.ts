export const loadAppleScript = (): Promise<void> => {
	return new Promise((resolve, reject) => {
		if (window.AppleID) return resolve();

		const script = document.createElement("script");
		script.src =
			"https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js";
		script.async = true;
		script.onload = () => resolve();
		script.onerror = () => reject("Apple script load failed");

		document.body.appendChild(script);
	});
};
