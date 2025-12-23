"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardTitle } from "@/components";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input"; 
import { type HealthFormValues, healthFormSchema } from "./health-schema";
import { useTranslation } from "react-i18next";


export function HealthForm() {
	const { t } = useTranslation();
	const [isSubmitting, setIsSubmitting] = useState(false);

	const form = useForm<HealthFormValues>({
		resolver: zodResolver(healthFormSchema),
		defaultValues: {
			height: "186 sm",
			weight: "102 kg",
			heartRate: "120 p/m",
			bloodPressure: "56",
		},
	});

	const onSubmit = async (values: HealthFormValues) => {
		setIsSubmitting(true);
		try {
			console.log("Form values:", values);
		
		} catch (error) {
			console.error("Error submitting form:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<Card className="border">
			<CardContent>
				<CardTitle className="text-lg font-semibold mb-6">
					{t("dashboard.linkedDevices.account.healthForm.title")}	
				</CardTitle>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
						<div className="grid grid-cols-2 gap-6">
							
							<FormField
								control={form.control}
								name="height"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											{t("dashboard.linkedDevices.account.healthForm.heightLabel")}	
										</FormLabel>
										<Input {...field} placeholder="186 sm" />
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="weight"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											{t("dashboard.linkedDevices.account.healthForm.weightLabel")}
										</FormLabel>
										<Input {...field} placeholder="102 kg" />
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="heartRate"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											{t("dashboard.linkedDevices.account.healthForm.heartRateLabel")}
										</FormLabel>
										<Input {...field} placeholder="120 p/m" />
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="bloodPressure"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											{t("dashboard.linkedDevices.account.healthForm.bloodPressureLabel")}
										</FormLabel>
										<Input {...field} placeholder="56" />
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<div className="flex justify-start pt-4">
							<Button
								type="submit"
								disabled={isSubmitting}
								className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-lg font-semibold"
							>
											{t("dashboard.linkedDevices.account.healthForm.saveButton")}
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
