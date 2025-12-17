import { Check, CheckCheck, Pause, Play } from "lucide-react";
import { useState } from "react";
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
}

export function MessageBubble({
	content,
	time,
	isSent,
	isRead = false,
	images,
	isAudio = false,
	audioDuration = "0:00",
}: MessageBubbleProps) {
	const [isPlaying, setIsPlaying] = useState(false);
	const [audioProgress, setAudioProgress] = useState([30]);

	return (
		<div
			className={cn(
				"flex flex-col max-w-[75%] animate-fade-in",
				isSent ? "items-end ml-auto" : "items-start mr-auto",
			)}
		>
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
					<div className={cn("grid gap-2 mt-2", images.length > 1 && "grid-cols-2")}>
						{images.map((img, idx) => (
							<img
								key={idx}
								src={img}
								alt="Attachment"
								className="rounded-lg w-full h-32 object-cover"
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
