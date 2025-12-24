import { z } from "zod";

export const paymentHistorySchema = z.object({
	type: z.string().optional(),
	status: z.string().optional(),
	dateRange: z.string().optional(),
});

export type IPaymentHistorySchema = z.infer<typeof paymentHistorySchema>;
