import type { TFunction } from "i18next";
import { z } from "zod";

export function registerByDoctorSchema(t: TFunction) {
	return z
		.object({
			fullName: z.string().min(1, t("auth.register_by_doctor.fullname_required")),
			phone: z.string().min(1, t("auth.register_by_doctor.phone_required")),
			password: z
				.string({
					error: t("auth.register_by_doctor.password_required"),
				})
				.min(1, { message: t("auth.register_by_doctor.password_required") }),

			confirmPassword: z
				.string({
					error: t("auth.register_by_doctor.confirm_password_required"),
				})
				.min(1, {
					message: t("auth.register_by_doctor.confirm_password_required"),
				}),

			gender: z.enum(["male", "female"]),

			date_of_birth: z
				.date({ error: t("auth.register_by_doctor.date") })
				.default(new Date())
				.optional(),

			experience: z.number().optional(),

			specialization: z
				.array(z.string())
				.max(5, t("auth.register_by_doctor.specialization_max"))
				.min(1, t("auth.register_by_doctor.specialization_required")),

			fee: z.number().optional(),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: t("auth.register_by_doctor.passwords_do_not_match"),
			path: ["confirmPassword"],
		});
}

export type RegisterByDoctorFormData = z.infer<
	ReturnType<typeof registerByDoctorSchema>
>;
