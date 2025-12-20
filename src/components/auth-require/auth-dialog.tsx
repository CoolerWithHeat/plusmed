import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
} from "@/components/ui/dialog";
import { PhoneInput } from "../ui/phone-input";

interface AuthModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
	const { t } = useTranslation();
	
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[440px] p-0 gap-0 bg-white">
				<DialogHeader className="px-8 pt-8 pb-6 space-y-3">
					<DialogDescription className="text-center text-gray-600 text-base leading-relaxed">
						{t("auth.modal.description")}
					</DialogDescription>
				</DialogHeader>

				<div className="px-8 pb-8 space-y-4">
					<PhoneInput variant="outline" />
				</div>

				<Button size="xl" className="mx-8 mb-8">
					{t("auth.modal.login")}
				</Button>
			</DialogContent>
		</Dialog>
	);
}
