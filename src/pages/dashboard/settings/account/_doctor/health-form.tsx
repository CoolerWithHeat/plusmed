"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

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

import { type HealthFormValues, healthFormSchema } from "../health-schema";
import { SettingsService } from "@/services/_authenticated/settings";
import { AuthService } from "@/services/auth/log-in";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";

const { useUpdateDoctorProfile } = new SettingsService();
const { setLoggedInUser } = new AuthService();

const { getUserInfo } = new TempRegisteredUserStorage();

export function DoctorHealthForm() {
    const user = getUserInfo()

    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { mutateAsync } = useUpdateDoctorProfile();

    const form = useForm<HealthFormValues>({
        resolver: zodResolver(healthFormSchema),
        defaultValues: {
            height: user?.vitals?.height || "",
            weight: user?.vitals?.weight || "",
            heartRate: user?.vitals?.heart_beat || "",
            bloodPressure: user?.vitals?.blood_pressure || "",
        },
        mode: "onSubmit",
    });

    const onSubmit = (values: HealthFormValues) => {
        setIsSubmitting(true);
        const oldUser = { ...user }
        delete oldUser.role
        mutateAsync(
            {
                vitals: { ...values }
            },
            {
                onSuccess: (res) => {
                    toast.success(res.message);
                    delete res.message;
                    setLoggedInUser({ ...res, role: user?.role })
                },
                onError: (err: any) => {
                    toast.error(err.message);
                },
                onSettled: () => {
                    setIsSubmitting(false);
                },
            }
        );
    };

    return (
        <Card className="border">
            <CardContent>
                <CardTitle className="text-lg font-semibold mb-6">
                    {t("dashboard.linkedDevices.account.healthForm.title")}
                </CardTitle>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="height"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            {t(
                                                "dashboard.linkedDevices.account.healthForm.heightLabel"
                                            )}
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
                                        <FormLabel>
                                            {t(
                                                "dashboard.linkedDevices.account.healthForm.weightLabel"
                                            )}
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
                                        <FormLabel>
                                            {t(
                                                "dashboard.linkedDevices.account.healthForm.heartRateLabel"
                                            )}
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
                                        <FormLabel>
                                            {t(
                                                "dashboard.linkedDevices.account.healthForm.bloodPressureLabel"
                                            )}
                                        </FormLabel>
                                        <Input {...field} placeholder="120/80" />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="pt-4">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-lg font-semibold"
                            >
                                {t(
                                    "dashboard.linkedDevices.account.healthForm.saveButton"
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
