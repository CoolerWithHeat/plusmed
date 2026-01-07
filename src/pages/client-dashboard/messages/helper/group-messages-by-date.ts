import type { MessageType } from "@/types/_authenticated/messenger/message";
import { formatLocalizedDate } from "@/utils/date-format";

export function groupMessagesByDate(messages: MessageType[]) {
	const sorted = [...messages].sort(
		(a, b) =>
			new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime(),
	);

	const grouped: Record<string, MessageType[]> = {};

	sorted.forEach((msg) => {
		const date = formatLocalizedDate(msg.createdDate);

		if (!grouped[date]) {
			grouped[date] = [];
		}

		grouped[date].push(msg);
	});

	return Object.entries(grouped).map(([date, content]) => ({
		date,
		content,
	}));
}
