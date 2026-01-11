import type { MessageType } from "@/types/_authenticated/messenger/message";
import { formatDateLocal } from "@/utils/date-format";
import type { TFunction } from "i18next";

export function groupMessagesByDate(messages: MessageType[], t: TFunction) {
	const sorted = [...messages].sort(
		(a, b) =>
			new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime(),
	);

	const today = formatDateLocal(new Date());
	const grouped: Record<string, MessageType[]> = {};
	sorted.forEach((msg) => {
		const date = formatDateLocal(msg.createdDate);

		if (!grouped[date]) {
			grouped[date] = [];
		}

		grouped[date].push(msg);
	});

	return Object.entries(grouped).map(([date, content]) => ({
		date: date === today ? t("dashboard.paymentHistory.today") : date,
		content,
	}));
}
