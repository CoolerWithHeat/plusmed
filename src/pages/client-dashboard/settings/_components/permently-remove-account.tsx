import { Card, CardContent, CardHeader, CardTitle } from "@/components";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DeleteAccountDialog } from "../devices/_components/delete-account-dialog";

export default function PermentlyRemoveAccount() {
    const [isDeleteAccountDialogOpen, setIsDeleteAccountDialogOpen] = useState(false);
    const { t } = useTranslation();
    return <div className="flex items-center flex-col gap-2">

        <Card className="mt-8 pt-8 border-t">
            <CardHeader className="space-y-4">
                <div>
                    <CardTitle className="text-lg font-semibold text-destructive flex items-center gap-2">
                        {t("dashboard.linkedDevices.devices.deleteAccount.title")}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                        {t("dashboard.linkedDevices.devices.deleteAccount.description")}
                    </p>
                </div>
                <CardContent className="px-0 py-2">
                    <Button
                    variant="destructive"
                    onClick={() => setIsDeleteAccountDialogOpen(true)}
                >
                    {t("dashboard.linkedDevices.devices.deleteAccount.button")}
                </Button>
                </CardContent>
            </CardHeader>
        </Card>

        <DeleteAccountDialog
            open={isDeleteAccountDialogOpen}
            onOpenChange={setIsDeleteAccountDialogOpen}
        />
    </div>
}