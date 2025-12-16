/** @format */
import type { TFunction } from "i18next";
import { z } from "zod";

enum CompanyTypeEnum {
  clinics = "clinics",
  pharmacies = "pharmacies",
}

export const companySchema = function (t: TFunction) {
  return z.object({
    companyType: z.nativeEnum(CompanyTypeEnum, { error: "" }),
    companyName: z
      .string()
      .min(2, t("Company name must be at least 2 characters")),
    heading: z.string().optional(),
    website: z
      .string()
      .url("Please enter a valid URL")
      .optional()
      .or(z.literal("")),
    officeAddress: z
      .string()
      .min(5, "Office address must be at least 5 characters"),
    phoneNumber: z.string().min(10, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address"),
    inn: z
      .string()
      .min(10, "INN must be at least 10 digits")
      .max(12, "INN must not exceed 12 digits"),
    ogrn: z.string().min(13, "OGRN must be at least 13 digits"),
    legalName: z.string().min(2, "Legal name must be at least 2 characters"),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters"),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
  });
};

export type ICompanySchema = z.infer<ReturnType<typeof companySchema>>;
