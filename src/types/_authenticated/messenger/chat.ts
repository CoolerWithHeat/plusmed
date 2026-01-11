export interface ConversationItem {
	id: number;
	name: string;
	imageUrl: string | null;
	count: number;
	lastSeen: string | null;
	lastConversationTime: string;
	isOnline: boolean | null;
	fee: number | null;
	speciality: string | null;
	status: string | null;
	lastText: string;
	type: string;
	roleName: string;
	isEnoughMoney: boolean;
	isChatActive: boolean;
	age: number;
	messages: Array<IMessage>;
	profileImageUrl: string | null;
}

type IMessage = {
	chatId: number;
};

export interface IChatResult {
	status: number;
	message: string;
	statusName: string;
	data: {
		object: Array<ConversationItem>;
		totalElements: number;
		totalPages: number;
		currentPage: number;
		count: number;
	};
	pageParams: number[];
}
