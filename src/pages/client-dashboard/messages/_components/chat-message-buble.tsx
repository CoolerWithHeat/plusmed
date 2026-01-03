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
	fromUser?: string;
	toUser?: string;
	messageType?: string;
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
	fromUser,
	toUser,
	messageType = "MESSAGE",
}: MessageBubbleProps) {
	const [isPlaying, setIsPlaying] = useState(false);
	const [audioProgress, setAudioProgress] = useState([30]);
	const [showActions, setShowActions] = useState(false);

	const handleCopy = () => {
		if (content) {
			navigator.clipboard.writeText(content);
			toast.success("Copied to clipboard!");
		}
	};

	const handleReply = () => {
		onReply?.();
		toast.info("Reply feature coming soon");
	};

	const handleDelete = () => {
		onDelete?.();
		toast.error("Message deleted");
	};

	// Handle different message types
	const renderContent = () => {
		if (!content) return null;

		switch (messageType) {
			case "MESSAGE":
				return (
					<p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
						{content}
					</p>
				);
			case "SYSTEM":
			case "NOTIFICATION":
				return (
					<div className="text-xs text-muted-foreground italic bg-muted/50 p-2 rounded">
						{content}
					</div>
				);
			default:
				return (
					<p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
						{content}
					</p>
				);
		}
	};

	// If it's a system/notification message, render differently
	if (messageType === "SYSTEM" || messageType === "NOTIFICATION") {
		return (
			<div className="flex justify-center my-2">
				<div className="px-3 py-1 text-xs text-muted-foreground bg-muted rounded-full">
					{content}
				</div>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"group flex flex-col max-w-[75%] animate-fade-in relative mb-3",
				isSent ? "items-end ml-auto" : "items-start mr-auto",
			)}
			onMouseEnter={() => setShowActions(true)}
			onMouseLeave={() => setShowActions(false)}
		>
			<div className="flex items-center gap-1">
				{/* Actions for received messages */}
				{!isSent && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className={cn(
									"h-6 w-6 rounded-full opacity-0 transition-opacity hover:bg-accent",
									showActions && "opacity-100",
								)}
							>
								<MoreVertical className="h-3.5 w-3.5 text-muted-foreground" />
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

				{/* Message bubble */}
				<div
					className={cn(
						"rounded-2xl px-4 py-2.5 transition-all duration-200",
						isSent
							? "bg-primary text-primary-foreground rounded-br-md"
							: "bg-muted text-foreground rounded-bl-md",
					)}
				>
					{renderContent()}

					{/* Images */}
					{images && images.length > 0 && (
						<div
							className={cn("grid gap-2 mt-3", images.length > 1 && "grid-cols-2")}
						>
							{images.map((img, idx) => (
								<img
									key={idx}
									src={img}
									alt="Attachment"
									className="rounded-lg w-full h-32 object-cover cursor-pointer hover:opacity-90 transition-opacity"
									onClick={() => window.open(img, "_blank")}
								/>
							))}
						</div>
					)}

					{/* Audio player */}
					{isAudio && (
						<div className="flex items-center gap-3 min-w-[200px] mt-2">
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

				{/* Actions for sent messages */}
				{isSent && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className={cn(
									"h-6 w-6 rounded-full opacity-0 transition-opacity hover:bg-accent",
									showActions && "opacity-100",
								)}
							>
								<MoreVertical className="h-3.5 w-3.5 text-muted-foreground" />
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
									Copy text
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
			{/* Timestamp and read status */}
			<div
				className={cn(
					"flex items-center gap-1 mt-1 px-1",
					isSent ? "flex-row-reverse" : "justify-start",
				)}
			>
				<span className="text-xs text-muted-foreground">{time}</span>
				{isSent &&
					(isRead ? (
						<CheckCheck className="h-3 w-3 text-primary" />
					) : (
						<Check className="h-3 w-3 text-muted-foreground" />
					))}
			</div>
		</div>
	);
}
