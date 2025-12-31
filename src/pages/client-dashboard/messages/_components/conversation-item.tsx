import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCheck } from "lucide-react";

interface ConversationItemProps {
	name: string;
	avatar?: string;
	lastMessage: string;
	time: string;
	unreadCount?: number;
	isRead?: boolean;
	isActive?: boolean;
	onClick?: () => void;
}

export function ConversationItem({
	name,
	avatar,
	lastMessage,
	unreadCount = 0,
	isRead = true,
	time,
	isActive = false,
	onClick,
}: ConversationItemProps) {
	const initials = name
		.split(" ")
		.map((n) => n[0])
		.join("")
		.slice(0, 2);

	return (
		<div
			onClick={onClick}
			className={cn(
				"flex items-center gap-3 p-3 cursor-pointer transition-all duration-200 rounded-lg mx-2",
				"hover:bg-accent/50",
				isActive && "bg-accent",
			)}
		>
			<Avatar className="h-12 w-12 shrink-0 ring-2 ring-background shadow-soft border border-border">
				<AvatarImage src={avatar} alt={name} />
				<AvatarFallback className="font-medium uppercase">
					{initials}
				</AvatarFallback>
			</Avatar>

			<div className="flex-1 min-w-0">
				<div className="flex items-center justify-between gap-2">
					<span className="text-xs text-muted-foreground shrink-0">{time}</span>
				</div>
				<h3 className="font-semibold text-foreground text-wrap break-words truncate">
					{name}
				</h3>
				<div className="flex items-center justify-between gap-2 mt-0.5">
					<p className="text-sm text-muted-foreground truncate">
						{lastMessage?.startsWith("You:") ? (
							<>
								<span className="text-foreground/70">You: </span>
								{lastMessage.replace("You: ", "")}
							</>
						) : (
							lastMessage
						)}
					</p>
					<div className="flex items-center gap-1.5 shrink-0">
						{isRead && !unreadCount && (
							<CheckCheck className="h-4 w-4 text-primary" />
						)}
						{unreadCount > 0 && (
							<Badge className="h-5 min-w-5 px-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
								{unreadCount}
							</Badge>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
