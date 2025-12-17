import {
	Check,
	CheckCheck,
	Copy,
	MoreVertical,
	Pause,
	Play,
	Reply,
	Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
	content?: string;
	time: string;
	isSent: boolean;
	isRead?: boolean;
	images?: string[];
	isAudio?: boolean;
	audioDuration?: string;
	onDelete?: () => void;
	onReply?: () => void;
}

export function MessageBubble({
	content,
	time,
	isSent,
	isRead = false,
	images,
	isAudio = false,
	audioDuration = "0:00",
	onDelete,
	onReply,
}: MessageBubbleProps) {
	const [isPlaying, setIsPlaying] = useState(false);
	const [audioProgress, setAudioProgress] = useState([30]);
	const [showActions, setShowActions] = useState(false);

	const handleCopy = () => {
		if (content) {
			navigator.clipboard.writeText(content);
			toast("Copied!");
		}
	};

	const handleReply = () => {
		onReply?.();
		toast("Reply feature coming soon");
	};

	const handleDelete = () => {
		onDelete?.();
		toast.error("Deleted");
	};

	return (
		<div
			className={cn(
				"group flex flex-col max-w-[75%] animate-fade-in relative",
				isSent ? "items-end ml-auto" : "items-start mr-auto",
			)}
			onMouseEnter={() => setShowActions(true)}
			onMouseLeave={() => setShowActions(false)}
		>
			<div className="flex items-center gap-1">
				{!isSent && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className={cn(
									"h-7 w-7 rounded-full opacity-0 transition-opacity",
									showActions && "opacity-100",
								)}
							>
								<MoreVertical className="h-4 w-4 text-muted-foreground" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="start" className="w-40">
							<DropdownMenuItem onClick={handleReply}>
								<Reply className="h-4 w-4 mr-2" />
								Reply
							</DropdownMenuItem>
							{content && (
								<DropdownMenuItem onClick={handleCopy}>
									<Copy className="h-4 w-4 mr-2" />
									Copy
								</DropdownMenuItem>
							)}
							<DropdownMenuSeparator />
							<DropdownMenuItem
								onClick={handleDelete}
								className="text-destructive focus:text-destructive"
							>
								<Trash2 className="h-4 w-4 mr-2" color="red" />
								Delete
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)}

				<div
					className={cn(
						"rounded-2xl px-4 py-2.5 shadow-message",
						isSent
							? "bg-message-sent text-message-sent-foreground rounded-br-md"
							: "bg-message-received text-foreground rounded-bl-md",
					)}
				>
					{content && (
						<p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
					)}

					{images && images.length > 0 && (
						<div
							className={cn(
								"grid gap-2",
								content && "mt-2",
								images.length > 1 && "grid-cols-2",
							)}
						>
							{images.map((img, idx) => (
								<img
									key={idx}
									src={img}
									alt="Attachment"
									className="rounded-lg w-full h-32 object-cover cursor-pointer hover:opacity-90 transition-opacity"
								/>
							))}
						</div>
					)}

					{isAudio && (
						<div className="flex items-center gap-3 min-w-[200px]">
							<button
								type="button"
								onClick={() => setIsPlaying(!isPlaying)}
								className={cn(
									"h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
									isSent
										? "bg-primary-foreground/20 hover:bg-primary-foreground/30"
										: "bg-primary/20 hover:bg-primary/30",
								)}
							>
								{isPlaying ? (
									<Pause
										className={cn(
											"h-4 w-4",
											isSent ? "text-primary-foreground" : "text-primary",
										)}
									/>
								) : (
									<Play
										className={cn(
											"h-4 w-4 ml-0.5",
											isSent ? "text-primary-foreground" : "text-primary",
										)}
									/>
								)}
							</button>
							<div className="flex-1">
								<Slider
									value={audioProgress}
									onValueChange={setAudioProgress}
									max={100}
									step={1}
									className={cn(
										"w-full",
										isSent
											? "[&_[role=slider]]:bg-primary-foreground [&_.bg-primary]:bg-primary-foreground"
											: "",
									)}
								/>
							</div>
							<span
								className={cn(
									"text-xs shrink-0",
									isSent ? "text-primary-foreground/80" : "text-muted-foreground",
								)}
							>
								{audioDuration}
							</span>
						</div>
					)}
				</div>

				{/* Actions Menu - appears on right for sent messages */}
				{isSent && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className={cn(
									"h-7 w-7 rounded-full opacity-0 transition-opacity",
									showActions && "opacity-100",
								)}
							>
								<MoreVertical className="h-4 w-4 text-muted-foreground" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-40">
							<DropdownMenuItem onClick={handleReply}>
								<Reply className="h-4 w-4 mr-2" />
								Reply
							</DropdownMenuItem>
							{content && (
								<DropdownMenuItem onClick={handleCopy}>
									<Copy className="h-4 w-4 mr-2" />
									Copy
								</DropdownMenuItem>
							)}
							<DropdownMenuSeparator />
							<DropdownMenuItem
								onClick={handleDelete}
								className="text-destructive focus:text-destructive"
							>
								<Trash2 className="h-4 w-4 mr-2" />
								Delete
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)}
			</div>

			<div
				className={cn(
					"flex items-center gap-1 mt-1 px-1",
					isSent && "flex-row-reverse",
				)}
			>
				<span className="text-[11px] text-muted-foreground">{time}</span>
				{isSent &&
					(isRead ? (
						<CheckCheck className="h-3.5 w-3.5 text-primary" />
					) : (
						<Check className="h-3.5 w-3.5 text-muted-foreground" />
					))}
			</div>
		</div>
	);
}
