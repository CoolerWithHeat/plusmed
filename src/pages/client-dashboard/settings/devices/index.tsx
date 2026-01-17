import { Button, Card } from "@/components";
import { useConfirm } from "@/contexts/confirm-modal/confirm-provider";
import { DevicesService } from "@/services/_authenticated/devices";
import type { IDevice } from "@/types/_authenticated/devices";
import { useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Globe, Monitor, Trash2, UserX } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ContentSection } from "../_components/content-section";
import { DeleteAccountDialog } from "./_components/delete-account-dialog";

const { useFetchDevices, useDeleteTrustedDevice } = new DevicesService();
export default function LinkedDevices() {
  const { data: devices, isLoading } = useFetchDevices();
  const { mutateAsync: deleteDevice, isPending } = useDeleteTrustedDevice();
  const queryClient = useQueryClient();
  const [isDeleteAccountDialogOpen, setIsDeleteAccountDialogOpen] =
    useState(false);

  const confirm = useConfirm();
  const { t } = useTranslation();

  const handleDelete = (id: number) => {
    confirm({
      title: t("dashboard.linkedDevices.devices.deleteTitle"),
      body: t("dashboard.linkedDevices.devices.deleteBody"),
      actionButton: t("dashboard.linkedDevices.devices.deleteAction"),
      cancelButton: t("dashboard.linkedDevices.devices.cancelAction"),
      isPending,
    }).then(() => {
      deleteDevice(id, {
        onSuccess: (res) => {
          queryClient.invalidateQueries({
            queryKey: ["devices"],
          });

          if (res.status === 400 && !res.success) {
            toast.error(res.message);
            return;
          }

          toast.success(t("dashboard.linkedDevices.devices.deleteSuccess"));
        },
        onError: (err) => {
          if (err instanceof AxiosError) {
            toast.error(err.response?.data.message);
          }
        },
      });
    });
  };

  const handleDeleteAllOthers = () => {
    const currentUserAgent = window?.navigator?.userAgent;
    const otherDevices = devicesArray.filter(
      (device) => device.userAgent !== currentUserAgent,
    );

    if (otherDevices.length === 0) {
      toast.info(t("dashboard.linkedDevices.devices.noOtherDevices"));
      return;
    }

    confirm({
      title: t("dashboard.linkedDevices.devices.deleteAllTitle"),
      body: t("dashboard.linkedDevices.devices.deleteAllBody"),
      actionButton: t("dashboard.linkedDevices.devices.deleteAction"),
      cancelButton: t("dashboard.linkedDevices.devices.cancelAction"),
      isPending,
    }).then(async () => {
      let deletedCount = 0;
      let failedCount = 0;

      for (const device of otherDevices) {
        try {
          const res = await deleteDevice(device.id);
          if (res.status === 400 && !res.success) {
            failedCount++;
          } else {
            deletedCount++;
          }
        } catch (err) {
          failedCount++;
        }
      }

      queryClient.invalidateQueries({
        queryKey: ["devices"],
      });

      if (deletedCount > 0) {
        toast.success(t("dashboard.linkedDevices.devices.deleteAllSuccess"));
      }
      if (failedCount > 0) {
        toast.error(`Failed to delete ${failedCount} device(s)`);
      }
    });
  };

  const devicesArray = Array.isArray(devices?.data) ? devices.data : [];

  const hasOtherDevices =
    devicesArray.filter(
      (device) => device.userAgent !== window?.navigator?.userAgent,
    ).length > 0;

  return (
    <ContentSection
      title={t("dashboard.linkedDevices.devices.title")}
      desc={t("dashboard.linkedDevices.devices.description")}
    >
      {!isLoading && devicesArray.length > 1 && hasOtherDevices && (
        <div className="mb-4 flex justify-end">
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDeleteAllOthers}
            disabled={isPending}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {t("dashboard.linkedDevices.devices.deleteAllOthers")}
          </Button>
        </div>
      )}
      <Card className="overflow-hidden p-0">
        {isLoading ? (
          <DevicesLoadingSkeleton />
        ) : devicesArray.length > 0 ? (
          <div className="divide-y">
            {devicesArray.map((device) => (
              <RegisteredDeviceCard
                key={device?.id}
                {...device}
                onDelete={handleDelete}
                isActive={window?.navigator?.userAgent === device.userAgent}
              />
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="text-muted-foreground">
              {t("dashboard.linkedDevices.devices.empty")}
            </p>
          </div>
        )}
      </Card>

      {/* Delete Account Section */}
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

      <DeleteAccountDialog
        open={isDeleteAccountDialogOpen}
        onOpenChange={setIsDeleteAccountDialogOpen}
      />
    </ContentSection>
  );
}

interface RegisteredDeviceCardProps extends IDevice {
  onDelete?: (id: number) => void;
  isActive?: boolean;
}

function RegisteredDeviceCard({
  id,
  tokenDate,
  ip,
  browser,
  clientOS,
  onDelete,
  isActive,
}: RegisteredDeviceCardProps) {
  const { t } = useTranslation();
  const formatDate = (date: string) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex items-center justify-between gap-4 py-3 px-4 border-b hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Monitor className="h-4 w-4 text-muted-foreground shrink-0" />
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="flex items-center gap-2 text-sm font-medium truncate">
            {browser}
            {isActive && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-1.5 py-0.5 text-[10px] font-medium text-green-600">
                ● {t("Current")}
              </span>
            )}
          </p>{" "}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              <span className="font-mono">{ip}</span>
            </span>
            {clientOS && <span>{clientOS}</span>}{" "}
            {clientOS && <span>{clientOS}</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {formatDate(tokenDate)}
        </span>
        <button
          type="button"
          onClick={() => onDelete?.(id)}
          className="p-1.5 hover:bg-destructive/10 hover:text-destructive rounded transition-colors"
          aria-label="Delete device"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function DevicesLoadingSkeleton() {
  return (
    <div className="divide-y">
      {[...Array(3)].map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 py-3 px-4 border-b animate-pulse"
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="h-4 w-4 bg-muted rounded shrink-0" />
            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="flex items-center gap-3">
                <div className="h-3 w-16 bg-muted rounded" />
                <div className="h-3 w-24 bg-muted rounded" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="h-3 w-24 bg-muted rounded" />
            <div className="h-8 w-8 bg-muted rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
