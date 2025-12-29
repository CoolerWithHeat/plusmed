export const replacerText = ({
	text,
	target = "xmed",
	replaceTo = "PlusMed",
}: {
	text: string;
	target?: string;
	replaceTo?: string;
}): string => {
	if (typeof text === "string") {
		return text.replace(new RegExp(target, "gi"), replaceTo);
	}

	return text;
};
