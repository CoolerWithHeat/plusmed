import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { fonts } from "@/config/fonts";
import { buttonVariants } from "@/lib/helpers/button-variants";
import { cn } from "@/lib/utils";
import { useFont } from "@/providers/font-provider";
import { useTheme } from "@/providers/theme-provider";

/* ===============================
   CONSTANT
================================ */
const PREVIEW_HEIGHT = "min-h-[180px]";

/* ===============================
   SCHEMA
================================ */
const appearanceFormSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
  font: z.enum(fonts),
});

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>;

/* ===============================
   COMPONENT
================================ */
export function AppearanceForm() {
  const { t } = useTranslation();
  const { font, setFont } = useFont();
  const { theme, setTheme } = useTheme();

  const defaultValues: Partial<AppearanceFormValues> = {
    theme: theme as "light" | "dark" | "system",
    font,
  };

  const form = useForm<AppearanceFormValues>({
    resolver: zodResolver(appearanceFormSchema),
    defaultValues,
  });

  function onSubmit(data: AppearanceFormValues) {
    if (data.font !== font) setFont(data.font);
    if (data.theme !== theme) setTheme(data.theme);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* ================= FONT ================= */}
        <FormField
          control={form.control}
          name="font"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {t("dashboard.linkedDevices.appearance.font.label")}
              </FormLabel>

              <div className="relative w-max">
                <FormControl>
                  <select
                    {...field}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-[200px] appearance-none font-normal capitalize",
                      "dark:bg-background dark:hover:bg-background"
                    )}
                  >
                    {fonts.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <ChevronDownIcon className="absolute end-3 top-2.5 h-4 w-4 opacity-50" />
              </div>

              <FormDescription className="font-manrope">
                {t("dashboard.linkedDevices.appearance.font.description")}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* ================= THEME ================= */}
        <FormField
          control={form.control}
          name="theme"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {t("dashboard.linkedDevices.appearance.theme.label")}
              </FormLabel>

              <FormDescription>
                {t("dashboard.linkedDevices.appearance.theme.description")}
              </FormDescription>

              <FormMessage />

              <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="grid grid-cols-3 gap-6 pt-2"
              >
                {/* ============ LIGHT ============ */}
                <FormItem>
                  <div className="mb-2 text-sm font-medium">
                    {t("dashboard.linkedDevices.appearance.theme.light")}
                  </div>

                  <FormLabel className="[&:has([data-state=checked])>div]:border-primary cursor-pointer">
                    <FormControl>
                      <RadioGroupItem value="light" className="sr-only" />
                    </FormControl>

                    <div
                      className={cn(
                        "rounded-md border-2 border-muted p-1 transition-colors hover:border-accent h-full",
                        PREVIEW_HEIGHT
                      )}
                    >
                      <div className="space-y-2 rounded-sm bg-[#ecedef] p-2 h-full">
                        <div className="space-y-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                          <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                </FormItem>

                {/* ============ DARK ============ */}
                <FormItem>
                  <div className="mb-2 text-sm font-medium">
                    {t("dashboard.linkedDevices.appearance.theme.dark")}
                  </div>

                  <FormLabel className="[&:has([data-state=checked])>div]:border-primary cursor-pointer">
                    <FormControl>
                      <RadioGroupItem value="dark" className="sr-only" />
                    </FormControl>

                    <div
                      className={cn(
                        "rounded-md border-2 border-muted p-1 transition-colors hover:border-accent h-full",
                        PREVIEW_HEIGHT
                      )}
                    >
                      <div className="space-y-2 rounded-sm bg-slate-950 p-2 h-full">
                        <div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                </FormItem>

                {/* ============ SYSTEM ============ */}
                <FormItem>
                  <div className="mb-2 text-sm font-medium">
                    {t("dashboard.linkedDevices.appearance.theme.system")}
                  </div>

                  <FormLabel className="[&:has([data-state=checked])>div]:border-primary cursor-pointer">
                    <FormControl>
                      <RadioGroupItem value="system" className="sr-only" />
                    </FormControl>

                    <div
                      className={cn(
                        "rounded-md border-2 border-muted p-1 transition-colors hover:border-accent h-full",
                        PREVIEW_HEIGHT
                      )}
                    >
                      <div className="space-y-2 rounded-sm bg-gradient-to-r from-[#ecedef] from-50% to-slate-950 to-50% p-2 h-full">
                        <div className="flex gap-1">
                          <div className="flex-1 space-y-2 rounded-md bg-white p-2 shadow-sm">
                            <div className="h-2 w-[80px] rounded-lg bg-[#ecedef]" />
                            <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                          </div>
                          <div className="flex-1 space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                            <div className="h-2 w-[80px] rounded-lg bg-slate-400" />
                            <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <div className="flex-1 flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                            <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                            <div className="h-2 w-[50px] rounded-lg bg-[#ecedef]" />
                          </div>
                          <div className="flex-1 flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                            <div className="h-4 w-4 rounded-full bg-slate-400" />
                            <div className="h-2 w-[50px] rounded-lg bg-slate-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </FormLabel>
                </FormItem>
              </RadioGroup>
            </FormItem>
          )}
        />

        <Button type="submit">
          {t("dashboard.linkedDevices.appearance.submit")}
        </Button>
      </form>
    </Form>
  );
}
