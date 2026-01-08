import type * as React from "react";

import { cn } from "@/lib/utils";

interface TextareaProps extends React.ComponentProps<"textarea"> {
  resize?: "none" | "horizontal" | "vertical" | "both";
}

function Textarea({ className, resize, ...props }: TextareaProps) {
  
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        resize === "none" && "resize-none",
        resize === "horizontal" && "resize-x",
        resize === "vertical" && "resize-y",
        resize === "both" && "resize",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };