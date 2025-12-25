export interface ITransaction {
	id: number;
	appointmentId: number;
	amount: number;
	date: string;
	description: string;
	tariffAtThatMoment: number;
	maskedCardNumber: string;
	patientName: string;
	doctorName: string;
	type: string;
	event: string;
	paymentFor: string;
	paymentMode: string;
	status: string;
	imageUrl: string;
	cardType: string;
	cardTypeImage: string;
}

export interface IPaymentData {
	balance: number;
	transactions: ITransaction[];
	withdrawableBalance: number;
	totalCount: number;
	currentPage: number;
	totalPages: number;
}

export interface IPaymentHistoryResponse {
	status: number;
	message: string;
	statusName: string;
	data: IPaymentData;
}

export interface IWithdrawalResponse {
	status: number;
	message: string;
	statusName: string;
	data: {
		requestId?: string;
		amount?: number;
		status?: string;
	} | null;
}
