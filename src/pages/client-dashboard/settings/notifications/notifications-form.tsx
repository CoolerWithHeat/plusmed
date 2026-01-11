import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Switch } from "@/components/ui/switch";

const notificationsFormSchema = (t: TFunction) =>
	z.object({
		type: z.enum(["all", "mentions", "none"], {
			error: (iss) =>
				iss.input === undefined
					? t("dashboard.linkedDevices.notifications.errors.typeRequired")
					: undefined,
		}),
		mobile: z.boolean().default(false).optional(),
		communication_emails: z.boolean().default(false).optional(),
		social_emails: z.boolean().default(false).optional(),
		marketing_emails: z.boolean().default(false).optional(),
		security_emails: z.boolean(),
	});

type NotificationsSchema = ReturnType<typeof notificationsFormSchema>;
type NotificationsFormValues = z.infer<NotificationsSchema>;

// This can come from your database or API.
const defaultValues: Partial<NotificationsFormValues> = {
	type: "all",
	communication_emails: false,
	marketing_emails: false,
	social_emails: true,
	security_emails: true,
};

export function NotificationsForm() {
	const { t } = useTranslation();

	const form = useForm<NotificationsFormValues>({
		resolver: zodResolver(notificationsFormSchema(t)),
		defaultValues,
	});

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit((data) => console.log(data))}
				className="space-y-8"
			>
				<FormField
					control={form.control}
					name="type"
					render={({ field }) => (
						<FormItem className="relative space-y-3">
							<FormLabel>{t("dashboard.linkedDevices.notifications.title")}</FormLabel>
							<FormControl>
								<RadioGroup
									onValueChange={field.onChange}
									defaultValue={field.value}
									className="flex flex-col gap-2"
								>
									<FormItem className="flex items-center">
										<FormControl>
											<RadioGroupItem value="all" />
										</FormControl>
										<FormLabel className="font-normal">
											{t("dashboard.linkedDevices.notifications.types.all")}
										</FormLabel>
									</FormItem>
									<FormItem className="flex items-center">
										<FormControl>
											<RadioGroupItem value="mentions" />
										</FormControl>
										<FormLabel className="font-normal">
											{t("dashboard.linkedDevices.notifications.types.mentions")}
										</FormLabel>
									</FormItem>
									<FormItem className="flex items-center">
										<FormControl>
											<RadioGroupItem value="none" />
										</FormControl>
										<FormLabel className="font-normal">
											{t("dashboard.linkedDevices.notifications.types.none")}
										</FormLabel>
									</FormItem>
								</RadioGroup>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<div className="relative">
					<h3 className="mb-4 text-lg font-medium">
						{t("dashboard.linkedDevices.notifications.title")}
					</h3>
					<div className="space-y-4">
						<FormField
							control={form.control}
							name="communication_emails"
							render={({ field }) => (
								<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
									<div className="space-y-0.5">
										<FormLabel className="text-base">
											{t(
												"dashboard.linkedDevices.notifications.emailSection.labelCommunication",
											)}
										</FormLabel>
										<FormDescription>
											{t(
												"dashboard.linkedDevices.notifications.emailSection.descCommunication",
											)}
										</FormDescription>
									</div>
									<FormControl>
										<Switch checked={field.value} onCheckedChange={field.onChange} />
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="marketing_emails"
							render={({ field }) => (
								<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
									<div className="space-y-0.5">
										<FormLabel className="text-base">
											{t(
												"dashboard.linkedDevices.notifications.emailSection.labelMarketing",
											)}
										</FormLabel>
										<FormDescription>
											{t(
												"dashboard.linkedDevices.notifications.emailSection.descMarketing",
											)}
										</FormDescription>
									</div>
									<FormControl>
										<Switch checked={field.value} onCheckedChange={field.onChange} />
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="social_emails"
							render={({ field }) => (
								<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
									<div className="space-y-0.5">
										<FormLabel className="text-base">
											{t("dashboard.linkedDevices.notifications.emailSection.labelSocial")}
										</FormLabel>
										<FormDescription>
											{t("dashboard.linkedDevices.notifications.emailSection.descSocial")}
										</FormDescription>
									</div>
									<FormControl>
										<Switch checked={field.value} onCheckedChange={field.onChange} />
									</FormControl>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="security_emails"
							render={({ field }) => (
								<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
									<div className="space-y-0.5">
										<FormLabel className="text-base">
											{t(
												"dashboard.linkedDevices.notifications.emailSection.labelSecurity",
											)}
										</FormLabel>
										<FormDescription>
											{t(
												"dashboard.linkedDevices.notifications.emailSection.descSecurity",
											)}
										</FormDescription>
									</div>
									<FormControl>
										<Switch
											checked={field.value}
											onCheckedChange={field.onChange}
											disabled
											aria-readonly
										/>
									</FormControl>
								</FormItem>
							)}
						/>
					</div>
				</div>
				<FormField
					control={form.control}
					name="mobile"
					render={({ field }) => (
						<FormItem className="relative flex flex-row items-start">
							<FormControl>
								<Checkbox checked={field.value} onCheckedChange={field.onChange} />
							</FormControl>
							<div className="space-y-1 leading-none">
								<FormLabel>
									{t("dashboard.linkedDevices.notifications.mobile.label")}
								</FormLabel>
								<FormDescription>
									{t("dashboard.linkedDevices.notifications.mobile.description")}{" "}
									<Link
										to="/dashboard/settings"
										className="underline decoration-dashed underline-offset-4 hover:decoration-solid"
									>
										{t("dashboard.linkedDevices.notifications.mobile.link")}{" "}
									</Link>
									{t("dashboard.linkedDevices.notifications.mobile.descriptionEnd")}
								</FormDescription>
							</div>
						</FormItem>
					)}
				/>
				<Button type="submit">
					{t("dashboard.linkedDevices.notifications.submit")}
				</Button>
			</form>
		</Form>
	);
}
