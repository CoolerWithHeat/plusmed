import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import * as React from "react";
import { useTranslation } from "react-i18next";

export default function PrescriptionsAdd() {
    const [date, setDate] = React.useState<Date | undefined>(undefined);
    const { t } = useTranslation();
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild className="">
                    <Button variant="outline" className="!bg-transparent text-primary font-semibold text-sm hover:text-red-600 " >
                        {t("dashboard.prescriptions.prescriptionsForm.newButton")}
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{t("dashboard.prescriptions.prescriptionsForm.title")}</DialogTitle>
                    </DialogHeader>

                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">{t("dashboard.prescriptions.prescriptionsForm.doctorNameLabel")}</Label>
                            <Input id="name-1" name="name" placeholder={t("dashboard.prescriptions.prescriptionsForm.doctorNamePlaceholder")} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">{t("dashboard.prescriptions.prescriptionsForm.diagnosisLabel")}</Label>
                            <Input placeholder={t("dashboard.prescriptions.prescriptionsForm.diagnosisPlaceholder")} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">{t("dashboard.prescriptions.prescriptionsForm.medicineLabel")}</Label>
                            <Input placeholder={t("dashboard.prescriptions.prescriptionsForm.medicinePlaceholder")} />
                        </div>
                        <div className="flex flex-col gap-3">
                            <Label htmlFor="minMaxInput" className="text-sm ">
                               {t("dashboard.prescriptions.prescriptionsForm.dosageLabel")}
                            </Label>
                            <NumberInput
                                id="minMaxInput"
                                placeholder={t("dashboard.prescriptions.prescriptionsForm.dosagePlaceholder")}
                                min={1}
                                max={100}
                                defaultValue={10}
                            />
                        </div>
                        <div className="flex gap-2 ">
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="time-picker" className="px-1">
                                    {t("dashboard.prescriptions.prescriptionsForm.timeLabel")}
                                </Label>
                                <Input
                                    type="time"
                                    id="time-picker"
                                    step="1"
                                    defaultValue="10:30:00"
                                    className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none w-28"
                                />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="date-picker" className="px-1">
                                    {t("dashboard.prescriptions.prescriptionsForm.startDateLabel")}
                                </Label>
                                <DatePicker
                                    variant="secondary"
                                    selected={date}
                                    onSelect={(selected) => setDate(selected as Date)}
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline"> {t("dashboard.prescriptions.prescriptionsForm.cancelButton")}</Button>
                        </DialogClose>
                        <Button type="submit"> {t("dashboard.prescriptions.prescriptionsForm.saveButton")}</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
