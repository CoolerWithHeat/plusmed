import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { UserX } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function AccountRemovalPanel() {
  const { t } = useTranslation();
  const [isDeleteAccountDialogOpen, setIsDeleteAccountDialogOpen] =
    useState<boolean>(false);
  const handleDeleteAccount = () => {
    console.log("Account deleted");
    setIsDeleteAccountDialogOpen(false);
  };

  return (
    <>
      <div className="mt-8 pt-8 border-t">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-destructive flex items-center gap-2">
              <UserX className="h-5 w-5" />
              {t("dashboard.linkedDevices.devices.deleteAccount.title")}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {t("dashboard.linkedDevices.devices.deleteAccount.description")}
            </p>
          </div>
          <Button
            variant="destructive"
            onClick={() => setIsDeleteAccountDialogOpen(true)}
          >
            {t("dashboard.linkedDevices.devices.deleteAccount.button")}
          </Button>
        </div>
      </div>

      <AlertDialog
        open={isDeleteAccountDialogOpen}
        onOpenChange={setIsDeleteAccountDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t(
                "dashboard.linkedDevices.devices.deleteAccount.confirmTitle",
              ) || "Are you absolutely sure?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                "dashboard.linkedDevices.devices.deleteAccount.confirmDescription",
              ) ||
                "This action cannot be undone. This will permanently delete your account and remove your data from our servers."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t("common.cancel") || "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAccount}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("common.delete") || "Delete Account"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default AccountRemovalPanel;
