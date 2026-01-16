import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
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
import { SettingsService } from "@/services/_authenticated/settings";
import { AuthService } from "@/services/auth/log-in";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import { NumberInput } from "../../../../../components/ui/number-input";
import { type HealthFormValues, healthFormSchema } from "../health-schema";

const { useUpdatePatientInfo, useGetVitals } = new SettingsService();
const { setLoggedInUser } = new AuthService();

const { getUserInfo } = new TempRegisteredUserStorage();

export function PatientHealthForm() {
  const user = getUserInfo();

  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { mutateAsync } = useUpdatePatientInfo();
  const { mutateAsync: getVitals } = useGetVitals();
  const {
    auth: { setUser },
  } = useAuthStore();

  const form = useForm<HealthFormValues>({
    resolver: zodResolver(healthFormSchema(t)),
    defaultValues: {
      height: user?.vitals?.height ? Number(user?.vitals?.height) : undefined,
      weight: user?.vitals?.weight ? Number(user?.vitals?.weight) : undefined,
      heartRate: user?.vitals?.heartRate
        ? Number(user?.vitals?.heartRate)
        : undefined,
      bloodPressure: user?.vitals?.bloodPressure,
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    const fetchVitals = async () => {
      try {
        const response = await getVitals(undefined);
        if (response?.data) {
          const vitalsData = response.data;
          form.reset({
            height: vitalsData.height ? Number(vitalsData.height) : undefined,
            weight: vitalsData.weight ? Number(vitalsData.weight) : undefined,
            heartRate: vitalsData.heartRate
              ? Number(vitalsData.heartRate)
              : undefined,
            bloodPressure: vitalsData.bloodPressure,
          });
        }
      } catch (error) {
        console.error("Failed to fetch vitals:", error);
      }
    };

    fetchVitals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (values: HealthFormValues) => {
    setIsSubmitting(true);
    mutateAsync(
      {
        vitals: {
          height: values.height?.toString(),
          weight: values.weight?.toString(),
          heartRate: values.heartRate?.toString(),
          bloodPressure: values.bloodPressure,
        },
      },
      {
        onSuccess: (res) => {
          const updatedVitals = {
            height: values.height?.toString(),
            weight: values.weight?.toString(),
            heartRate: values.heartRate?.toString(),
            bloodPressure: values.bloodPressure,
          };
          const updatedUser = { ...user, ...res.data, vitals: updatedVitals };
          setLoggedInUser(updatedUser);
          setUser(updatedUser);
          toast.success(t("auth.success"));
        },
        onError: (err) => {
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
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                    <NumberInput
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="186 sm"
                      suffix="sm"
                    />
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
                    <NumberInput
                      value={field.value}
                      onValueChange={field.onChange}
                      suffix="kg"
                    />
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
                    <NumberInput
                      value={field.value}
                      onValueChange={field.onChange}
                      suffix="p/m"
                    />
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
                    <Input
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="120/80"
                    />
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
                {t("dashboard.linkedDevices.account.healthForm.saveButton")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
