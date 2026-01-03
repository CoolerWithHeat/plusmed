/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, MailIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Button,
  Checkbox,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components";
import CommonMap from "@/components/common/maps/common-map";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { PhoneInput } from "@/components/ui/phone-input";
import { mapConfig } from "@/config/map-config";
import { CompanyRegistrationAPI } from "@/services/register-company";
import { companySchema, type ICompanySchema } from "../schema";
import { GroupTimePicker } from "./time-picker";
import FileDropzone from "./upload-certificates";
import ImageDropzone from "./upload-logo";

const CompanyRegister = () => {
  const { t } = useTranslation();
  const [selectedLocation, setSelectedLocation] =
    useState<Array<number> | null>(null);
  const [openingTime, setOpeningTime] = useState<string | undefined>(undefined);
  const [closingTime, setClosingTime] = useState<string | undefined>(undefined);

  const companyApi = new CompanyRegistrationAPI();
  const { mutate, isPending, isError, error } =
    companyApi.useSendCompanyRequest();

  const onSelectLocation = (location: Array<number>) => {
    setSelectedLocation(location);
    console.log("Selected location:", location);
  };

  const form = useForm<ICompanySchema>({
    resolver: zodResolver(companySchema(t)),
    mode: "onChange",
    defaultValues: {
      companyType: undefined,
      companyName: "",
      heading: "",
      website: "",
      officeAddress: "",
      phoneNumber: "",
      email: "",
      inn: "",
      ogrn: "",
      legalName: "",
      description: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: ICompanySchema) => {
    console.log("Form submitted successfully:", data);

    // Validate business hours
    if (openingTime && closingTime) {
      const opening = new Date(`2000-01-01T${openingTime}:00`);
      const closing = new Date(`2000-01-01T${closingTime}:00`);

      if (opening >= closing) {
        alert("Opening time must be before closing time!");
        return;
      }
    }

    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const value = data[key as keyof ICompanySchema];
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    if (selectedLocation) {
      formData.append("latitude", selectedLocation[0].toString());
      formData.append("longitude", selectedLocation[1].toString());
    }

    // Add business hours to formData
    if (openingTime) {
      formData.append("openingTime", openingTime);
    }
    if (closingTime) {
      formData.append("closingTime", closingTime);
    }

    mutate(formData, {
      onSuccess: () => {
        alert("Company profile created successfully!");
        form.reset();
        setSelectedLocation(null);
        setOpeningTime(undefined);
        setClosingTime(undefined);
      },
      onError: (error) => {
        console.error("Error creating company profile:", error);
        alert("Failed to create company profile. Please try again.");
      },
    });
  };

  return (
    <div className="flex justify-center py-10">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col w-full max-w-lg space-y-8"
        >
          <div className="flex justify-center text-2xl font-semibold font-montserrat">
            <h1>{t("company-registration.title")}</h1>
          </div>

          {isError && (
            <div
              className="p-4 text-sm text-red-800 rounded-lg bg-red-50"
              role="alert"
            >
              Error: {error?.message || "Failed to submit form"}
            </div>
          )}
          {/* тип компани */}
          <FormField
            control={form.control}
            name="companyType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {t("company-registration.companyType.label")}
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full !bg-background">
                      <SelectValue
                        placeholder={t(
                          "company-registration.companyType.placeholder"
                        )}
                        className="!bg-background"
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>
                        {t("company-registration.companyType.label")}
                      </SelectLabel>
                      <SelectItem value="clinics">
                        {t("company-registration.companyType.clinics")}
                      </SelectItem>
                      <SelectItem value="pharmacies">
                        {t("company-registration.companyType.pharmacies")}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* названия компани */}
          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="company-name">
                  {t("company-registration.companyName.label")}
                </FormLabel>
                <FormControl>
                  <Input
                    className="bg-background"
                    id="company-name"
                    type="text"
                    placeholder={t(
                      "company-registration.companyName.placeholder"
                    )}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Heading / SloganHeading / Slogan */}
          <FormField
            control={form.control}
            name="heading"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="heading">
                  {t("company-registration.heading.placeholder")}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={t("company-registration.heading.placeholder")}
                    id="heading"
                    className="bg-background"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("company-registration.website.label")}</FormLabel>
                <FormControl className="bg-background">
                  <InputGroup>
                    <InputGroupInput
                      placeholder="example.com"
                      className="!pl-1 "
                      value={
                        field.value ? field.value.replace("https://", "") : ""
                      }
                      onChange={(e) => {
                        const value = e.target.value.trim();
                        const url = value ? `https://${value}` : "";
                        field.onChange(url);
                      }}
                    />
                    <InputGroupAddon>
                      <InputGroupText>https://</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="officeAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="office-address">
                  {t("company-registration.officeAddress.label")}
                </FormLabel>
                <FormControl className="bg-background">
                  <Input
                    id="office-address"
                    placeholder={t(
                      "company-registration.officeAddress.placeholder"
                    )}
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="border text-center text-sm text-gray-500 h-400 rounded-md">
            <CommonMap
              key="company-register-map"
              width="100%"
              height="100%"
              center={[41.311864, 69.241265]}
              placeMark={mapConfig.officeCoordinates}
              isSelectable={true}
              setLocation={onSelectLocation}
            />
          </div>

          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-semibold">
              {t("company-registration.businessHours.title")}
            </h3>

            <div className="flex flex-row justify-start gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t("company-registration.businessHours.from")}
                </label>
                <div className="border rounded-md p-2 bg-background w-max px-4">
                  <div className="flex flex-row items-center gap-2 scale-110 origin-left w-max">
                    <Clock size={15} />
                    <GroupTimePicker
                      id="opening-time"
                      date={openingTime}
                      setDate={setOpeningTime}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t("company-registration.businessHours.to")}
                </label>
                <div className="flex flex-row items-center gap-2 border rounded-md p-2 bg-background w-max px-4">
                  <Clock size={15} />
                  <GroupTimePicker
                    id="closing-time"
                    date={closingTime}
                    setDate={setClosingTime}
                  />
                </div>
              </div>
            </div>
          </div>

          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="phone-number">
                  {t("company-registration.phoneNumber.label")}
                </FormLabel>
                <FormControl className="bg-background">
                  <PhoneInput
                    placeholder="99 999 99 99"
                    className="w-full "
                    variant={"outline"}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="email">
                  {t("company-registration.email.label")}
                </FormLabel>
                <FormControl className="bg-background">
                  <InputGroup>
                    <InputGroupInput
                      type="email"
                      autoComplete="off"
                      placeholder={t("company-registration.email.label")}
                      {...field}
                    />
                    <InputGroupAddon>
                      <MailIcon />
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormDescription>
                  {t("company-registration.email.description")}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-semibold">
              {t("company-registration.legalInfo.title")}
            </h3>

            <FormField
              control={form.control}
              name="inn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="inn">
                    {t("company-registration.legalInfo.inn")}
                  </FormLabel>
                  <FormControl className="bg-background">
                    <Input
                      id="inn"
                      type="text"
                      inputMode="numeric"
                      placeholder={t(
                        "company-registration.legalInfo.placeholderINN"
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ogrn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="ogrn">
                    {t("company-registration.legalInfo.ogrn")}
                  </FormLabel>
                  <FormControl className="bg-background">
                    <Input
                      id="ogrn"
                      type="text"
                      {...field}
                      placeholder={t(
                        "company-registration.legalInfo.placeholderOGRN"
                      )}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="legalName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="legal-name">
                    {t("company-registration.legalInfo.legalName")}
                  </FormLabel>
                  <FormControl className="bg-background">
                    <Input
                      id="legal-name"
                      type="text"
                      placeholder={t(
                        "company-registration.legalInfo.placeholderLegalName"
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <div className="flex-1 border p-4 rounded-md  bg-vibe-pure-pink  text-center text-sm font-montserrat font-bold text-gray-500">
              <FileDropzone />
            </div>
            <div className="flex-1 border p-4 rounded-md font-montserrat font-bold bg-vibe-pure-pink  text-center text-sm text-gray-500">
              <ImageDropzone />
            </div>
          </div>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="description">
                  {t("company-registration.description.label")}
                </FormLabel>
                <FormControl>
                  <Textarea
                    className="!bg-background !min-h-14 resize-none "
                    id="description"
                    placeholder={t(
                      "company-registration.description.placeholder"
                    )}
                    rows={6}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="acceptTerms"
            render={({ field }) => (
              <FormItem className="pt-2">
                <div className="flex items-center justify-center space-x-2">
                  <FormControl>
                    <Checkbox
                      id="terms"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>

                  <FormLabel
                    htmlFor="terms"
                    className="text-md font-medium leading-none !mt-0"
                  >
                    {t("company-registration.terms.agreeStart")}
                    <Link
                      to="/terms-of-use/patient-public-offer"
                      className="text-blue-500"
                    >
                      {t("company-registration.terms.agreeFinish")}
                    </Link>
                  </FormLabel>
                </div>

                <FormMessage className="flex justify-center" />
              </FormItem>
            )}
          />

          <div className="pt-4 flex justify-center">
            <Button type="submit" className="w-auto" disabled={isPending}>
              {isPending
                ? t("company-registration.actions.submitting")
                : t("company-registration.actions.submit")}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CompanyRegister;
