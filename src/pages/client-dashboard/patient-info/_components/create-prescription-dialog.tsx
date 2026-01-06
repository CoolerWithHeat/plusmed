import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import CreatePrescriptionStepOne from "./create-prescription-step-one";
import CreatePrescriptionStepTwo from "./create-prescription-step-two";
import { useTranslation } from "react-i18next";


interface Props {
    open: boolean;
    onClose: () => void;
}

type BaseData = {
    consultationDate: Date | null;
    diagnosis: string;
};

export default function CreatePrescriptionDialog({ open, onClose }: Props) {
    const [step, setStep] = useState<1 | 2>(1);
    const [baseData, setBaseData] = useState<BaseData>({
        consultationDate: null,
        diagnosis: "",
    });

    const { t } = useTranslation();
    const handleContinueFromStepOne = (data: BaseData) => {
        setBaseData(data);
        setStep(2);
    };

    const handleBackFromStepTwo = () => {
        setStep(1);
    };

    const handleCancel = () => {
        // optional: reset state or call onClose
        onClose?.();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="rounded-2xl">
                <DialogHeader>
                    <DialogTitle>
                        {step === 1 ? t("dashboard.prescriptions.new-prescription") : t("dashboard.prescriptions.create-prescription")}
                    </DialogTitle>
                </DialogHeader>

                {step === 1 && (
                    <CreatePrescriptionStepOne
                        initialData={baseData}
                        onCancel={handleCancel}
                        onContinue={handleContinueFromStepOne}
                    />
                )}

                {step === 2 && (
                    <CreatePrescriptionStepTwo
                        baseData={baseData}
                        onBack={handleBackFromStepTwo}
                        onClose={onClose}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
