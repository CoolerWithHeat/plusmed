import { cn } from "@/lib/utils";

export function ButtonGroup({ className, children }: React.ComponentProps<"div">) {
    return (
        <div className={cn("flex items-center", className)}>
            {children}
        </div>
    );
}
export function ButtonGroupSeparator() {
    return <div className="w-px h-9 bg-border" />;
}
