import type { TFunction } from "i18next";
import { z } from "zod";

export function registerByDoctorSchema(t: TFunction) {
	return z
		.object({
			fullName: z.string().min(1, t("auth.register_by_doctor.fullname_required")),
			phone: z.string().min(1, t("auth.register_by_doctor.phone_required")),
			password: z
				.string()
				.min(8, t("auth.register_by_doctor.password_min_length")),

			confirmPassword: z
				.string()
				.min(1, t("auth.register_by_doctor.confirm_password_required")),

			// gender is required with a default value of "0"
			// Using .default() makes the field optional in the input but ensures it always has a value
			gender: z.enum(["0", "1"]),

			date_of_birth: z.date({ error: t("auth.register_by_doctor.date") }).default(new Date()).optional(),

            experience: z.number().min(0, t("auth.register_by_doctor.experience_min")),
            
            specialization: z.array(z.string()).min(1, t("auth.register_by_doctor.specialization_required")),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: t("auth.register_by_doctor.passwords_do_not_match"),
			path: ["confirmPassword"],
		});
}

export type RegisterByDoctorFormData = z.infer<ReturnType<typeof registerByDoctorSchema>>;