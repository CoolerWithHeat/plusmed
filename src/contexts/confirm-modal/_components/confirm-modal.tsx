import { AlertTriangle } from "lucide-react";
import { memo } from "react";
import { Button } from "@/components";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "../../../lib/utils";
import type { ConfirmParams } from "../confirm-params";

export const ConfirmModal = memo(function ConfirmModal({
	params,
	onConfirm,
	onCancel,
	isOpen,
}: {
	readonly isOpen: boolean;
	readonly params: ConfirmParams;
	readonly onConfirm: () => void;
	readonly onCancel: () => void;
}) {
	if (!params) return;

	return (
		<Dialog open={isOpen} onOpenChange={onCancel}>
			<DialogContent
				className={cn(
					"gap-0 p-0 transition-all duration-200 sm:max-w-400",
					params.isPending && "bg-opacity-95 backdrop-blur-sm",
				)}
			>
				<div className="flex flex-col items-center p-6 text-center">
					<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
						<AlertTriangle className="h-6 w-6 text-red-500" />
					</div>
					<DialogHeader className="mx-auto space-y-2 text-center">
						<DialogTitle className="text-center font-medium text-base">
							{params.title}
						</DialogTitle>
						{params.body && (
							<DialogDescription className="text-center text-muted-foreground text-sm">
								{params.body}
							</DialogDescription>
						)}
					</DialogHeader>
				</div>

				{params.isPending && (
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
					</div>
				)}

				<DialogFooter className="flex gap-3 border-t p-4">
					<Button
						variant="outline"
						disabled={params.cancelActionDisabled}
						onClick={onCancel}
						className="w-full"
						isLoading={params.isPending}
					>
						{params.cancelButton}
					</Button>
					<Button
						className="w-full"
						onClick={onConfirm}
						isLoading={params.isPending}
					>
						{params.actionButton || "Confirm"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
});
