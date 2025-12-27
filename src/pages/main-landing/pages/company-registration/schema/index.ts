/** @format */
import type { TFunction } from "i18next";
import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

enum CompanyTypeEnum {
  clinics = "clinics",
  pharmacies = "pharmacies",
}

export const companySchema = (t: TFunction) =>
  z.object({
    companyType: z.nativeEnum(CompanyTypeEnum, { error: "" }),
    companyName: z
      .string()
      .min(2, t("company-registration.error.companyNameMin")),
    heading: z.string().optional(),
    website: z
      .string()
      .url(t("company-registration.error.websiteInvalid"))
      .optional()
      .or(z.literal("")),
    officeAddress: z
      .string()
      .min(5, t("company-registration.error.officeAddressMin")),
    phoneNumber: z
      .string({ error: t("company-registration.error.phoneInvalid") })
      .refine((data) => isValidPhoneNumber(data), {
        message: t("company-registration.error.phoneInvalid"),
      }),
    email: z.string().email(t("company-registration.error.emailInvalid")),
    inn: z
      .string()
      .min(10, t("company-registration.error.innMin"))
      .max(12, t("company-registration.error.innMax")),
    ogrn: z.string().min(13, t("company-registration.error.ogrnMin")),
    legalName: z.string().min(2, t("company-registration.error.legalNameMin")),
    description: z
      .string()
      .min(20, t("company-registration.error.descriptionMin")),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: t("company-registration.error.acceptTermsRequired"),
    }),
  });

export type ICompanySchema = z.infer<ReturnType<typeof companySchema>>;
