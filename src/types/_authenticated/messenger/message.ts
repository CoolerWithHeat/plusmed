export interface MessageType {
	chatId: number;
	fromUserId: number;
	fromFullName: string;
	fromProfileImage: string;
	role: string | null;
	toUserId: number;
	toFullName: string;
	toProfileImage: string | null;
	message: string;
	status: string;
	createdDate: string;
	isNotification: boolean;
	encounterStatus: string | null;
	messageType: string;
	chatStatus: string;
	doctorAppointmentId: number | null;
	documentUrl: string | null;
	callMe: boolean;
	date: string | null;
	timeSlot: string | null;
	appointmentStatus: string | null;
	imageThumbnailUrl: string | null;
	replyId: number | null;
	replyMessage: string | null;
	replyFullName: string | null;
	isPin: boolean | null;
	type: string;
	isAnalysis: boolean | null;
	isOffline: boolean;
	answer_2: string | null;
	answer_3: string | null;
	answer_4: string | null;
	doctor_id: number | null;
	isAIMessage: boolean | null;
}

export interface ReplyTo {
	id: number;
	fromUserId: number;
	message: string;
}
