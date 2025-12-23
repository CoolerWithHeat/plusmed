import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";

const accountFormSchema = (t: TFunction) => z.object({
  name: z
    .string()
    .min(1, t("dashboard.linkedDevices.account.name.required"))
    .min(2, t("dashboard.linkedDevices.account.name.min2"))
    .max(30, t("dashboard.linkedDevices.account.name.max30")),
  dob: z.date( t("dashboard.linkedDevices.account.dob.required")),
})

type AccountFormValues = z.infer<ReturnType<typeof accountFormSchema>>;

const defaultValues: Partial<AccountFormValues> = {
  name: "",
};

export function AccountForm() {
  const { t } = useTranslation();
  const form = useForm<AccountFormValues>({
    resolver: zodResolver(accountFormSchema(t)),
    defaultValues,
  });

  function onSubmit(data: AccountFormValues) {
    console.log(data);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("dashboard.linkedDevices.account.name.label")}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t("dashboard.linkedDevices.account.name.placeholder")}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                {t("dashboard.linkedDevices.account.name.description")}
              </FormDescription>
          
              <FormMessage/>
            </FormItem>
          )}
        />

    
        <FormField
          control={form.control}
          name="dob"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>{t("dashboard.linkedDevices.account.dob.label")}</FormLabel>
              <DatePicker
                variant="secondary"
                selected={field.value}
                onSelect={field.onChange}
              />
              <FormDescription>
                {t("dashboard.linkedDevices.account.dob.description")}
              </FormDescription>
              <FormMessage/>
            </FormItem>
          )}
        />

        <Button type="submit">{t("dashboard.linkedDevices.account.submit")}</Button>
      </form>
    </Form>
  );
}
