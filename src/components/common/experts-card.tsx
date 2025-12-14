import * as Separator from "@radix-ui/react-separator";
import { MessageCircleMore, Phone, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn, formatNumberWithSpace } from "@/lib/utils";
import type { Doctor } from "@/types/doctor";
import { Button } from "..";

interface ExpertCardProps extends React.HTMLAttributes<HTMLDivElement> {
	expertInfo: Doctor;
	actions?: ExpertCardActions;
}

interface ExpertCardActions {
	onChat?: (id: number) => void;
	onCall?: (id: number) => void;
}

export function ExpertCard({
	expertInfo,
	actions,
	className,
	...rest
}: ExpertCardProps) {
	console.log(expertInfo.speciality);
	const { t } = useTranslation();
	return (
		<div
			{...rest}
			className={cn(
				"w-full min-w-[280px] rounded-xl bg-background cursor-pointer p-3 sm:p-4 shadow-sm",
				className,
			)}
		>
			<div className="flex gap-3">
				<img
					src={expertInfo?.profileImageUrl}
					alt={expertInfo?.fullName}
					className="w-16 h-16 rounded-2xl object-cover shrink-0"
				/>
				<div className="flex-1 flex flex-col justify-center min-w-0">
					<div className="flex items-center justify-between gap-2">
						<h3 className="text-base font-semibold text-gray-900 truncate">
							{expertInfo?.fullName}
						</h3>
						<div className="flex items-center gap-1 text-red-500 font-semibold shrink-0">
							<span>{expertInfo?.rating}</span> <Star fill="red" size={14} />
						</div>
					</div>
					<Separator.Root
						orientation="horizontal"
						className="h-px bg-gray-200 w-full my-1"
					/>
					<div className="flex gap-1.5 text-xs">
						<span className="text-gray-500 shrink-0">
							{t("landing-parts.expert-card.direction")}
						</span>
						{expertInfo.speciality.map((el, index) => {
							return (
								<span key={index} className="font-medium text-gray-800 truncate">
									{el}
								</span>
							);
						})}
					</div>
					<div className="flex items-center justify-between mt-0.5 text-xs">
						<div className="flex gap-1.5">
							<span className="text-gray-500">
								{t("landing-parts.expert-card.experience")}
							</span>
							<span className="font-medium">{expertInfo?.experience} yil</span>
						</div>
						<div className="font-semibold text-gray-900 shrink-0">
							{formatNumberWithSpace(expertInfo?.fee)}
						</div>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-2 gap-3 mt-4">
				<Button
					variant="outline"
					onClick={(e) => {
						e.stopPropagation();
						actions?.onChat?.(expertInfo?.id);
					}}
					className="flex items-center justify-center hover:text-primary hover:bg-background h-9 gap-2 bg-background rounded-xl border border-border/50 text-primary text-sm"
				>
					<MessageCircleMore size={14} /> <span>Chat</span>
				</Button>
				<Button
					variant="outline"
					onClick={(e) => {
						e.stopPropagation();
						actions?.onCall?.(expertInfo?.id);
					}}
					className="flex items-center justify-center hover:text-primary hover:bg-background h-9 bg-background border border-border/50 gap-2 rounded-xl text-primary text-sm"
				>
					<Phone size={14} className="text-primary fill-primary" />
					<span>Call</span>
				</Button>
			</div>
		</div>
	);
}
