import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/stores/auth-store";
import { performLogout } from "@/utils/logout";
import { ConfirmDialog } from "./confirm-dialog";

interface SignOutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  const { t } = useTranslation();
  const { auth } = useAuthStore();

  const handleSignOut = () => {
    // Use the centralized logout function
    performLogout(auth.isDeviceDeleted);
  };

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("signOutDialog.title")}
      desc={t("signOutDialog.description")}
      confirmText={t("common.signOut")}
      handleConfirm={handleSignOut}
      className="sm:max-w-sm"
      cancelBtnText={t("common.cancel")}
    />
  );
}
