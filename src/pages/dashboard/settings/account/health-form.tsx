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

export function HealthForm() {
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
			// Handle form submission
			console.log("Form values:", values);
			// You can send this to an API endpoint here
		} catch (error) {
			console.error("Error submitting form:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<Card className="border">
			<CardContent>
                <CardTitle className="text-lg font-semibold mb-6">Health information</CardTitle>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
						<div className="grid grid-cols-2 gap-6">
							{/* Height Field */}
							<FormField
								control={form.control}
								name="height"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											Height
										</FormLabel>
										<Input
											{...field}
											className="bg-muted text-foreground border-0 focus-visible:ring-1"
											placeholder="186 sm"
										/>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Weight Field */}
							<FormField
								control={form.control}
								name="weight"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											Weight
										</FormLabel>
										<Input
											{...field}
											className="bg-muted text-foreground border-0 focus-visible:ring-1"
											placeholder="102 kg"
										/>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Heart Rate Field */}
							<FormField
								control={form.control}
								name="heartRate"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											Heart rate
										</FormLabel>
										<Input
											{...field}
											className="bg-muted text-foreground border-0 focus-visible:ring-1"
											placeholder="120 p/m"
										/>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Blood Pressure Field */}
							<FormField
								control={form.control}
								name="bloodPressure"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-foreground">
											Blood pressure
										</FormLabel>
										<Input
											{...field}
											className="bg-muted text-foreground border-0 focus-visible:ring-1"
											placeholder="56"
										/>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						{/* Save All Button */}
						<div className="flex justify-start pt-4">
							<Button
								type="submit"
								disabled={isSubmitting}
								className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-lg font-semibold"
							>
								{isSubmitting ? "Saving..." : "Save All"}
							</Button>
						</div>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
