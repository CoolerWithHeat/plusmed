import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";

interface ChatInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const ChatInput = React.forwardRef<HTMLInputElement, ChatInputProps>(
  ({ className, ...props }, ref) => (
    <Input
      autoComplete="off"
      ref={ref}
      name="message"
      className={cn(
        "max-h-12 px-4 py-3 bg-background text-sm placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 w-full rounded-md flex items-center resize-none",
        className
      )}
      {...props}
    />
  )
);
ChatInput.displayName = "ChatInput";

export { ChatInput };
