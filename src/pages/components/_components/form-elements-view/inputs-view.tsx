import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "lucide-react";
import { type ChangeEventHandler, useState } from "react";
import { useTranslation } from "react-i18next";
import type { UseFormReturn } from "react-hook-form";
import { Button, Form, Input, Label, Textarea } from "@/components";
import { Showcase } from "../card-overview";
import type { schemaType } from "./schema";

import { InputWithForm } from "./usege-with-hook-form";

interface InputShowcasesProps {
  form: UseFormReturn<schemaType>;
  onSubmit: (data: schemaType) => void;
}

const InputShowcases = ({ form, onSubmit }: InputShowcasesProps) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center ">
      <Showcase title={t("inputView.default")} size="sm">
        <Input
          type="email"
          placeholder={t("inputView.emailPlaceholder")}
          className="max-w-xs w-full"
        />
      </Showcase>

      <Showcase title={t("inputView.disabled")} size="sm">
        <Input
          type="email"
          placeholder={t("inputView.emailPlaceholder")}
          disabled
          className="max-w-xs w-full"
        />
      </Showcase>

      <Showcase title={t("inputView.withLabel")} size="sm">
        <div className="w-full max-w-xs">
          <Label htmlFor="email" className="text-sm md:text-base">
            {t("inputView.email")}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={t("inputView.emailPlaceholder")}
            className="mt-1"
          />
        </div>
      </Showcase>

      <Showcase title={t("inputView.withButton")} size="sm">
        <div className="w-full max-w-xs flex flex-col sm:flex-row items-center gap-2">
          <Input
            type="email"
            placeholder={t("inputView.emailPlaceholder")}
            className="flex-1"
          />
          <Button className="shadow w-full sm:w-auto">
            {t("inputView.subscribe")}
          </Button>
        </div>
      </Showcase>

      <Showcase title={t("inputView.withAdornments")} size="sm">
        <div className="w-full max-w-xs space-y-2">
          <div className="relative flex items-center rounded-md border pl-2">
            <MailIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder={t("inputView.emailPlaceholder")}
              className="border-0  shadow-none"
            />
          </div>
          <div className="relative flex items-center rounded-md border  px-2">
            <LockIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder={t("inputView.passwordPlaceholder")}
              className="border-0  shadow-none"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="ml-2"
            >
              {showPassword ? (
                <EyeOffIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              ) : (
                <EyeIcon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              )}
            </button>
          </div>
          <Button className="w-full">{t("inputView.logIn")}</Button>
        </div>
      </Showcase>

      <Showcase title={t("inputView.withHelperText")} size="sm">
        <div className="w-full max-w-xs space-y-1.5">
          <Label htmlFor="email-address" className="text-sm md:text-base">
            {t("inputView.emailAddress")}
          </Label>
          <Input
            id="email-address"
            type="email"
            placeholder={t("inputView.emailPlaceholder")}
          />
          <p className="text-xs md:text-sm text-muted-foreground">
            {t("inputView.neverShareEmail")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("inputView.withErrorMessage")} size="sm">
        <div className="w-full max-w-xs space-y-1.5">
          <Label
            htmlFor="email-address"
            className="text-sm md:text-base text-destructive"
          >
            {t("inputView.emailAddress")}
          </Label>
          <Input
            id="email-address"
            type="email"
            placeholder={t("inputView.emailPlaceholder")}
            className="border-destructive focus-visible:ring-destructive"
          />
          <p className="text-xs md:text-sm text-destructive">
            {t("inputView.invalidEmail")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("inputView.withForm")} size="sm">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 w-full max-w-xs"
          >
            <InputWithForm<schemaType>
              name="email"
              title={t("inputView.email")}
              placeholder={t("inputView.enterYourEmail")}
            />
            <Button type="submit" className="w-full">
              {t("inputView.submit")}
            </Button>
          </form>
        </Form>
      </Showcase>

      <Showcase title={t("inputView.fileInput")} size="sm">
        <div className="w-full max-w-xs">
          <Label htmlFor="picture" className="text-sm md:text-base">
            {t("inputView.profilePicture")}
          </Label>
          <Input id="picture" type="file" className="mt-1 file:pt-0.5" />
        </div>
      </Showcase>
    </div>
  );
};

export default InputShowcases;

export const TextareaShowcases = () => {
  const { t } = useTranslation();
  const [message, setMessage] = useState<string>();

  const handleChange: ChangeEventHandler<HTMLTextAreaElement> = (e) => {
    setMessage(e.target.value);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center ">
      <Showcase title={t("inputView.default")} size="sm">
        <Textarea
          placeholder={t("inputView.typeYourMessageHere")}
          className="min-w-[250px]"
        />
      </Showcase>

      <Showcase title={t("inputView.withBackground")} size="sm">
        <Textarea
          placeholder={t("inputView.typeYourMessageHere")}
          className="bg-muted shadow-none min-w-[250px]"
        />
      </Showcase>

      <Showcase title={t("inputView.disabled")} size="sm">
        <Textarea
          placeholder={t("inputView.typeYourMessageHere")}
          disabled
          className="min-w-[250px]"
        />
      </Showcase>

      <Showcase title={t("inputView.withLabel")} size="sm">
        <div className="w-full flex flex-col gap-2 min-w-[250px]">
          <Label htmlFor="message" className="text-sm md:text-base">
            {t("inputView.message")}
          </Label>
          <Textarea
            id="message"
            placeholder={t("inputView.typeYourMessageHere")}
          />
        </div>
      </Showcase>

      <Showcase title={t("inputView.rows")} size="sm">
        <Textarea
          placeholder={t("inputView.typeYourMessageHere")}
          rows={8}
          className="min-w-[250px]"
        />
      </Showcase>

      <Showcase title={t("inputView.withHelperText")} size="sm">
        <div className="w-full flex flex-col gap-2 min-w-[250px]">
          <Label htmlFor="message" className="text-sm md:text-base">
            {t("inputView.message")}
          </Label>
          <Textarea
            id="message"
            placeholder={t("inputView.typeYourMessageHere")}
          />
          <p className="text-xs md:text-sm text-muted-foreground">
            {t("inputView.messageCopiedToSupport")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("inputView.controlled")} size="sm">
        <Textarea
          value={message}
          onChange={handleChange}
          placeholder={t("inputView.typeYourMessageHere")}
          className="min-w-[250px]"
        />
      </Showcase>
    </div>
  );
};
