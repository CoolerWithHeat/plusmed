import React, { useState } from "react";
import {
    Accordion,
    AccordionItem,
    AccordionContent,
    AccordionTrigger,
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    ButtonGroup,
    ButtonGroupSeparator,
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Label,
    Input,
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    CardFooter,
    Separator,
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
    ItemActions,
    Avatar,
    AvatarImage,
    AvatarFallback,
    SelectGroup,
    SelectLabel,
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
    RadioGroupItem,
    RadioGroup,
} from "@/components/ui";
import { Slider as SliderPrimitive, Track as SliderTrack, Range as SliderRange, Thumb as SliderThumb } from "@radix-ui/react-slider";
import * as SliderRadixPrimitive from "@radix-ui/react-slider";
import * as motion from "framer-motion/client";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import {
    AppleIcon,
    ArrowBigDown,
    ArrowBigUp,
    ArrowLeftIcon,
    ArrowRight,
    ArrowRightIcon,
    BananaIcon,
    BellIcon,
    Check,
    CherryIcon,
    ChevronDown,
    CircleFadingArrowUp,
    CircleHelpIcon,
    CitrusIcon,
    Copy,
    ExternalLink,
    GrapeIcon,
    Heart,
    HeartIcon,
    Instagram,
    Loader,
    MessageCircleIcon,
    Minus,
    MoonIcon,
    MoreHorizontalIcon,
    OctagonAlert,
    Plus,
    Quote,
    Rocket,
    Settings2,
    Shapes,
    ShareIcon,
    Star,
    StarIcon,
    SunIcon,
    Trash,
    Twitch,
    Twitter,
    X,
    XIcon,
    Zap,
} from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/lib/helpers/button-variants";
import { badgeVariants } from "@/lib/helpers/badge-variants";
import { cva, type VariantProps } from "class-variance-authority";
import { Bar, BarChart, ResponsiveContainer } from "recharts";
import { Rating } from "./rating";

const fruits = [
    { value: "apple", label: "Apple", icon: AppleIcon },
    { value: "banana", label: "Banana", icon: BananaIcon },
    { value: "cherry", label: "Cherry", icon: CherryIcon },
    { value: "grapes", label: "Grapes", icon: GrapeIcon },
    { value: "citrus", label: "Citrus", icon: CitrusIcon },
];
const data = [
    { goal: 400 },
    { goal: 300 },
    { goal: 200 },
    { goal: 300 },
    { goal: 200 },
    { goal: 278 },
    { goal: 189 },
    { goal: 239 },
    { goal: 300 },
    { goal: 200 },
    { goal: 278 },
    { goal: 189 },
    { goal: 349 },
]



interface ShowCaseProps {
    title: string,
    children: React.ReactNode,
}

const sliderTrackVariants = cva(
    "relative w-full grow overflow-hidden rounded-full bg-primary/20",
    {
        variants: {
            size: {
                base: "h-1.5",
                medium: "h-2",
                large: "h-2.5",
            },
        },
        defaultVariants: {
            size: "base",
        },
    }
);
const sliderThumbVariants = cva(
    "block rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            size: {
                base: "h-4 w-4",
                medium: "h-5 w-5",
                large: "h-6 w-6",
            },
        },
        defaultVariants: {
            size: "base",
        },
    }
);

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive> &
    VariantProps<typeof sliderTrackVariants> & {
        rangeClassName?: string;
        thumbClassName?: string;
        trackClassName?: string;
    };

const Slider = React.forwardRef<
    React.ElementRef<typeof SliderPrimitive>,
    SliderProps
>(({ className, size, rangeClassName, thumbClassName, trackClassName, ...props }, ref) => (
    <SliderPrimitive
        ref={ref}
        className={cn(
            "relative flex w-full touch-none select-none items-center",
            className
        )}
        {...props}
    >
        <SliderTrack className={cn(sliderTrackVariants({ size }), trackClassName)}>
            <SliderRange className={cn("absolute h-full bg-primary", rangeClassName)} />
        </SliderTrack>
        <SliderThumb className={cn(sliderThumbVariants({ size }), thumbClassName)} />
    </SliderPrimitive>
));
Slider.displayName = SliderPrimitive.displayName;

// UNIVERSAL CARD WRAPPER
const Showcase = ({ title, children }: ShowCaseProps) => (
    <div className={`border ${title === "Buttons – With Full Width1" ? "w-[62%]" : "w-[30%]"} rounded-xl bg-card shadow-sm p-8 flex flex-col gap-5 items-center justify-center text-center`}>
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className={`flex justify-center ${title === "Buttons – With Full Width" ? "w-full" : ""}`}>{children}</div>
    </div>
);

// COPY TO CLIPBOARD
function useCopyToClipboard() {
    const [copied, setCopied] = useState(false);

    const copy = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);

            setTimeout(() => setCopied(false), 1500);
        } catch (err) {
            console.error("Failed to copy", err);
            setCopied(false);
        }
    };

    return [copied, copy] as const;
}

// --------------------------------------- ALL COMPONENTS--------------------------------------- //
const UiPart = ({ className, ...props }: SliderProps) => {
    const duration = 145;
    const [playbackTime, setPlaybackTime] = React.useState([78]);
    const [theme, setTheme] = useState("dark");
    const [isLiked, setIsLiked] = React.useState(false);
    const [isCopied, copyToClipboard] = useCopyToClipboard();
    const [progress, setProgress] = useState([30]);
    const ramExpansions = ["4GB", "6GB", "8GB"];
    const [value1, setValue1] = React.useState([30, 80]);
    const [value2, setValue2] = React.useState([30, 80]);
    const [value3, setValue3] = React.useState([20, 40, 80]);
    const [value, setValue] = React.useState("apple");
    const [goal, setGoal] = React.useState(350);

    function onClick(adjustment: number) {
        setGoal(Math.max(200, Math.min(400, goal + adjustment)))
    }

    const [from, to] = value2;
    const link = "https://www.shadcnui-blocks.com";
    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const items = [
        {
            title: "Is it accessible?",
            content: "Yes. It adheres to the WAI-ARIA design pattern.",
            icon: Zap,
            disabled: true,
        },
        {
            title: "Is it styled?",
            content:
                "Yes. It comes with default styles that match the other components.",
            icon: Zap,
            disabled: false,
        },
        {
            title: "Is it animated?",
            content:
                "Yes. It is animated by default, but you can disable animations.",
            icon: Zap,
            disabled: false,
        },
    ];

    return (
        <div className="w-full h-1000 pb-100">
            <h1 className="text-5xl font-bold text-center">
                All UI Components
            </h1>
            <div className="w-full h-full px-10 py-14 flex flex-col gap-10">
                <h2 className="text-4xl font-bold text-center">Accordion</h2>
                {/* GLOBAL GRID */}
                <div className="h-full flex flex-wrap gap-10 justify-center">

                    {/* ------------------------------ ACCORDIONS ------------------------------ */}

                    <Showcase title="Accordion – Default">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Outlined">
                        <Accordion type="single" collapsible className="w-80 space-y-2">
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="border rounded-md px-4"
                                >
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Boxed">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="border border-b-0 last:border-b rounded-md px-4"
                                >
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Contained">
                        <Accordion type="single" collapsible className="w-80 space-y-2">
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="bg-secondary rounded-md px-4"
                                >
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Box Contained">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="bg-muted rounded-md px-4 last:border-none"
                                >
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Tabs Style">
                        <Accordion
                            type="single"
                            collapsible
                            defaultValue="item-0"
                            className="w-80 space-y-2"
                        >
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="px-4 data-[state=open]:bg-secondary"
                                >
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Highlight Active">
                        <Accordion
                            defaultValue="item-0"
                            type="single"
                            collapsible
                            className="w-80"
                        >
                            {items.map(({ title, content }, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="data-[state=open]:border-b-2 border-indigo-600"
                                >
                                    <AccordionTrigger className="data-[state=open]:text-indigo-600">
                                        {title}
                                    </AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Multiple">
                        <Accordion
                            defaultValue={["item-0", "item-1"]}
                            type="multiple"
                            className="w-80"
                        >
                            {items.map(({ title, content }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Custom Plus Icon">
                        <Accordion
                            defaultValue="item-0"
                            type="single"
                            collapsible
                            className="w-80"
                        >
                            {items.map(({ title, content }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionPrimitive.Header className="flex">
                                        <AccordionPrimitive.Trigger className="flex w-full justify-between py-4 font-medium">
                                            {title}
                                            <Plus className="h-5 w-5" />
                                        </AccordionPrimitive.Trigger>
                                    </AccordionPrimitive.Header>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – With Icons">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content, icon: Icon }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-3">
                                            <Icon />
                                            {title}
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Media Content">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content, icon: Icon }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-3">
                                            <Icon />
                                            {title}
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        {content}
                                        <div className="mt-4 w-full aspect-video bg-muted rounded-xl" />
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>

                    <Showcase title="Accordion – Disabled Items">
                        <Accordion type="single" collapsible className="w-80">
                            {items.map(({ title, content, icon: Icon, disabled }, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger
                                        disabled={disabled}
                                        className={cn({ "opacity-50": disabled })}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon />
                                            {title}
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>{content}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Alert Dialogs</h2>
                {/* ------------------------------ ALERT DIALOGS ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Alert Dialog – Default">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Continue</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>

                    <Showcase title="Alert Dialog – With Icon">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                            <OctagonAlert className="h-5 w-5 text-destructive" />
                                        </div>
                                        Are you absolutely sure?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Continue</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>

                    <Showcase title="Alert Dialog – Destructive">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader className="items-center">
                                    <AlertDialogTitle>
                                        <div className="mb-2 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                                            <OctagonAlert className="h-7 w-7 text-destructive" />
                                        </div>
                                        Are you absolutely sure?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription className="text-center">
                                        This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>
                                        Continue
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>

                    <Showcase title="Alert Dialog – Info Style">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                                        <CircleFadingArrowUp className="h-[18px] w-[18px] text-primary" />
                                    </div>
                                    <AlertDialogTitle>New Update Available</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Please update to the latest version.
                                    </AlertDialogDescription>
                                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                                        <Badge variant="outline">Performance</Badge>
                                        <Badge variant="outline">UI Revamp</Badge>
                                        <Badge variant="outline">Bug Fixes</Badge>
                                        <Badge variant="outline">Security</Badge>
                                    </div>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>
                                        <Rocket /> Update Now
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>

                    <Showcase title="Alert Dialog – Custom Header">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <div className="-mt-3 -mx-6 border-b p-4 flex justify-between items-center">
                                    <AlertDialogTitle>Delete Account</AlertDialogTitle>
                                    <AlertDialogPrimitive.Cancel
                                        className={buttonVariants({
                                            variant: "ghost",
                                            size: "icon",
                                        })}
                                    >
                                        <X />
                                    </AlertDialogPrimitive.Cancel>
                                </div>
                                <AlertDialogHeader className="pt-2">
                                    <AlertDialogTitle>
                                        <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                            <OctagonAlert className="h-5 w-5 text-destructive" />
                                        </div>
                                        Confirm Delete
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction>Continue</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>

                    <Showcase title="Alert Dialog – Custom Footer">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline">Show Dialog</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="overflow-hidden">
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                            <OctagonAlert className="h-5 w-5 text-destructive" />
                                        </div>
                                        Are you absolutely sure?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter className="border-t -mx-6 -mb-6 px-6 py-5">
                                    <Button variant="link" className="text-muted-foreground">
                                        Learn More <ExternalLink />
                                    </Button>
                                    <AlertDialogCancel>
                                        <X /> Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>
                                        <Trash /> Continue
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </Showcase>
                </div>

                <h2 className="text-4xl font-bold text-center">Buttons</h2>
                {/* ------------------------------ BUTTONS ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – Variants">
                        <div className="flex flex-col gap-3 w-60">
                            <Button>Primary</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="destructive">Destructive</Button>
                            <Button variant="outline">Outline</Button>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Icons">
                        <div className="flex flex-col gap-4">
                            <Button size="icon"><Star /></Button>
                            <Button><Star /> Star</Button>
                            <Button>Read More <ArrowRight /></Button>
                            <Button><Loader className="animate-spin" /> Loading</Button>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – Button Group Example">
                        <div className="flex items-center gap-2">
                            <Button variant="outline"><Star /> Star</Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button size="icon" variant="outline">
                                        <ChevronDown />
                                    </Button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent className="min-w-52">
                                    <DropdownMenuLabel className="flex justify-between items-center gap-2">
                                        Lists
                                        <Button size="icon" variant="ghost" className="h-5 w-5"><X /></Button>
                                    </DropdownMenuLabel>

                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>🔮 Future ideas</DropdownMenuItem>
                                    <DropdownMenuItem>🚀 My stack</DropdownMenuItem>
                                    <DropdownMenuItem>✨ Inspiration</DropdownMenuItem>

                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem><Plus /> Create List</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Link">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Button variant="link">Link</Button>
                            <Button variant="link" disabled>
                                Disabled Link
                            </Button>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Social">
                        <div className="flex items-center gap-2">
                            <Button size="icon" className="rounded-full">
                                <Twitch />
                            </Button>
                            <Button size="icon" className="rounded-full">
                                <Instagram />
                            </Button>
                            <Button size="icon" className="rounded-full">
                                <Twitter />
                            </Button>
                        </div>

                    </Showcase>
                    <Showcase title="Buttons – With Social Login">
                        <div className="flex flex-col gap-2 max-w-60 w-full">
                            <Button variant="outline">
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    strokeWidth="0"
                                    viewBox="0 0 488 512"
                                    height="1em"
                                    width="1em"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                >
                                    <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                                </svg>
                                Sign up with Google
                            </Button>
                            <Button variant="outline">
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    strokeWidth="0"
                                    viewBox="0 0 512 512"
                                    height="1em"
                                    width="1em"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M391.17,103.47H352.54v109.7h38.63ZM285,103H246.37V212.75H285ZM120.83,0,24.31,91.42V420.58H140.14V512l96.53-91.42h77.25L487.69,256V0ZM449.07,237.75l-77.22,73.12H294.61l-67.6,64v-64H140.14V36.58H449.07Z"></path>
                                </svg>
                                Sign up with Twitch
                            </Button>
                            <Button variant="outline">
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    strokeWidth="0"
                                    viewBox="0 0 512 512"
                                    height="1em"
                                    width="1em"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
                                </svg>
                                Sign up with Twitter
                            </Button>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Rounded">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Button className="rounded-full">Rounded</Button>
                            <Button className="rounded-full" size="icon">
                                <StarIcon />
                            </Button>
                            <Button className="rounded-full">
                                <StarIcon /> Star
                            </Button>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Toggle">
                        <Button
                            size="icon"
                            variant="secondary"
                            className={cn("rounded-full h-10 w-10", {
                                "bg-rose-100 hover:bg-rose-100 focus:bg-rose-100": isLiked,
                            })}
                            onClick={() => setIsLiked(!isLiked)}
                        >
                            <Heart
                                className={cn("h-5! w-5!", {
                                    "fill-rose-600 stroke-rose-600": isLiked,
                                })}
                            />
                        </Button>
                    </Showcase>
                    <Showcase title="Buttons – With Theme toggle">
                        <Button size="icon" className={`rounded-full ${theme === "dark" ? "bg-black hover:bg-black" : ""}`} onClick={toggleTheme}>
                            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                        </Button>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Button className="w-full">
                            <StarIcon /> Star
                        </Button>
                    </Showcase>
                    <Showcase title="Buttons – With Group">
                        <ButtonGroup>
                            <Button variant="secondary" className="rounded-r-none">Left</Button>
                            <ButtonGroupSeparator />
                            <Button variant="secondary" className="rounded-none">Middle</Button>
                            <ButtonGroupSeparator />
                            <Button variant="secondary" className="rounded-l-none">Right</Button>
                        </ButtonGroup>
                    </Showcase>
                    <Showcase title="Buttons – With Group 2">
                        <div className="[&>*+*]:border-l-0">
                            <Button
                                variant="outline"
                                className="rounded-none first:rounded-l-md last:rounded-r-md gap-1 px-3.5 font-semibold hover:bg-green-600/20 hover:text-green-600"
                            >
                                <ArrowBigUp className="h-5! w-5!" /> 39
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-none first:rounded-l-md last:rounded-r-md hover:bg-rose-500/20 hover:text-rose-500"
                            >
                                <ArrowBigDown className="h-5! w-5!" />
                            </Button>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Icons">
                        <div className="flex items-center border rounded-full overflow-hidden p-1">
                            <p className="pl-4 pr-2 max-w-[25ch] text-ellipsis overflow-hidden whitespace-nowrap text-sm">
                                {link}
                            </p>
                            <Button
                                size="icon"
                                className="rounded-full"
                                onClick={() => copyToClipboard(link)}
                            >
                                {isCopied ? <Check /> : <Copy />}
                            </Button>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Icons">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Button variant="outline" size="icon">
                                    <BellIcon />
                                </Button>
                                <span className="absolute top-0 right-0 px-1 min-w-4 translate-x-1/2 -translate-y-1/2 origin-center flex items-center justify-center rounded-full text-xs bg-destructive text-white">
                                    2
                                </span>
                            </div>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Icons">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="outline">Left</Button>
                                </TooltipTrigger>
                                <TooltipContent side="left">Left tooltip</TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="outline">Top</Button>
                                </TooltipTrigger>
                                <TooltipContent side="top">Top tooltip</TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="outline">Bottom</Button>
                                </TooltipTrigger>
                                <TooltipContent side="bottom">Bottom tooltip</TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="outline">Right</Button>
                                </TooltipTrigger>
                                <TooltipContent side="right">Right tooltip</TooltipContent>
                            </Tooltip>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Icons">
                        <div className="flex items-center gap-2 flex-wrap">
                            <Button asChild>
                                <motion.button whileTap={{ scale: 0.85 }}>Tap</motion.button>
                            </Button>
                            <Button asChild size="icon">
                                <motion.button whileTap={{ scale: 0.85 }}>
                                    <StarIcon />
                                </motion.button>
                            </Button>
                            <Button asChild>
                                <motion.button whileTap={{ scale: 0.85 }}>
                                    <StarIcon /> Star
                                </motion.button>
                            </Button>
                        </div>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Badges</h2>
                {/* ------------------------------ Badge ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <div className="grid grid-cols-3 gap-1">
                            <Badge variant="default">Default</Badge>
                            <Badge variant="secondary">Secondary</Badge>
                            <Badge variant="outline">Outline</Badge>
                            <Badge variant="destructive">Destructive</Badge>
                            <Badge className="rounded-full">Rounded</Badge>
                            <Badge className="rounded-full border-none bg-linear-to-r from-sky-500 to-indigo-600 text-white">
                                Gradient
                            </Badge>
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Full Width">
                        <div className="flex items-center gap-3 flex-wrap">
                            <Badge className="bg-amber-600/10 dark:bg-amber-600/20 hover:bg-amber-600/10 text-amber-500 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mr-2" /> In
                                Progress
                            </Badge>
                            <Badge className="bg-red-600/10 dark:bg-red-600/20 hover:bg-red-600/10 text-red-500 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 mr-2" /> Blocked
                            </Badge>
                            <Badge className="bg-emerald-600/10 dark:bg-emerald-600/20 hover:bg-emerald-600/10 text-emerald-500 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-2" /> Done
                            </Badge>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="flex items-center gap-3 flex-wrap">
                            <Badge className="bg-amber-600/10 dark:bg-amber-600/20 hover:bg-amber-600/10 text-amber-500 border-amber-600/60 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mr-2" /> In
                                Progress
                            </Badge>
                            <Badge className="bg-red-600/10 dark:bg-red-600/20 hover:bg-red-600/10 text-red-500 border-red-600/60 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 mr-2" /> Blocked
                            </Badge>
                            <Badge className="bg-emerald-600/10 dark:bg-emerald-600/20 hover:bg-emerald-600/10 text-emerald-500 border-emerald-600/60 shadow-none rounded-full">
                                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-2" /> Done
                            </Badge>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="flex items-center gap-3 flex-wrap">
                            <Badge className="rounded-full pl-[3px]" variant="outline">
                                <img
                                    src="https://github.com/shadcn.png"
                                    className="mr-2 h-5 w-5 rounded-full"
                                    alt=""
                                    height={20}
                                    width={20}
                                />
                                shadcn
                            </Badge>
                            <Badge className="rounded-full pr-[3px]" variant="outline">
                                shadcn
                                <img
                                    src="https://github.com/shadcn.png"
                                    className="ml-2 h-5 w-5 rounded-full"
                                    alt=""
                                    height={20}
                                    width={20}
                                />
                            </Badge>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="flex items-center gap-3 flex-wrap">
                            <Badge className="rounded-full pl-1 gap-1.5">
                                <ArrowLeftIcon className="h-4 w-4" />
                                Left
                            </Badge>
                            <Badge className="rounded-full pr-1 gap-1.5">
                                Right
                                <ArrowRightIcon className="h-4 w-4" />
                            </Badge>
                            <Badge className="rounded-full pr-1 gap-1.5">
                                Remove
                                <XIcon className="h-4 w-4" />
                            </Badge>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <button
                            className={badgeVariants({
                                className: "cursor-pointer select-none focus:ring-offset-1",
                            })}
                        >
                            Clickable
                        </button>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <a
                            href="https://github.com/shadcn"
                            target="_blank"
                            className={cn(
                                badgeVariants({
                                    variant: "outline",
                                }),
                                "rounded-full pl-[3px]"
                            )}
                        >
                            <img
                                src="https://github.com/shadcn.png"
                                className="mr-2 h-5 w-5 rounded-full"
                                alt=""
                                height={20}
                                width={20}
                            />
                            shadcn
                        </a>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Card</h2>
                {/* ------------------------------ Card ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Card className="w-[350px]">
                            <CardHeader>
                                <CardTitle>Create Task</CardTitle>
                                <CardDescription>
                                    Quickly add a new task to stay organized.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form>
                                    <div className="grid w-full items-center gap-4">
                                        <div className="flex flex-col space-y-1.5">
                                            <Label htmlFor="name">Name</Label>
                                            <Input id="name" placeholder="Name of your project" />
                                        </div>
                                        <div className="flex flex-col space-y-1.5">
                                            <Label htmlFor="framework">Priority</Label>
                                            <Select>
                                                <SelectTrigger id="framework" className="w-full">
                                                    <SelectValue placeholder="Select" />
                                                </SelectTrigger>
                                                <SelectContent position="popper">
                                                    <SelectItem value="low">Low</SelectItem>
                                                    <SelectItem value="medium">Medium</SelectItem>
                                                    <SelectItem value="high">High</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </form>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="outline">Cancel</Button>
                                <Button>Create</Button>
                            </CardFooter>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="w-[350px] bg-secondary/50 shadow-none">
                            <CardHeader>
                                <CardTitle>Create Task</CardTitle>
                                <CardDescription>
                                    Quickly add a new task to stay organized.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form>
                                    <div className="grid w-full items-center gap-4">
                                        <div className="flex flex-col space-y-1.5">
                                            <Label htmlFor="name">Name</Label>
                                            <Input id="name" placeholder="Name of your project" />
                                        </div>
                                        <div className="flex flex-col space-y-1.5">
                                            <Label htmlFor="framework">Priority</Label>
                                            <Select>
                                                <SelectTrigger id="framework" className="w-full">
                                                    <SelectValue placeholder="Select" />
                                                </SelectTrigger>
                                                <SelectContent position="popper">
                                                    <SelectItem value="low">Low</SelectItem>
                                                    <SelectItem value="medium">Medium</SelectItem>
                                                    <SelectItem value="high">High</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </form>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="outline">Cancel</Button>
                                <Button>Create</Button>
                            </CardFooter>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="w-[350px]">
                            <CardHeader>
                                <CardTitle className="text-">Create an account</CardTitle>
                                <CardDescription>
                                    Start your free 30 days trials. Cancel at anytime.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form>
                                    <div className="grid w-full items-center gap-4">
                                        <div className="flex flex-col space-y-1.5">
                                            <Label htmlFor="email">Email</Label>
                                            <Input id="email" type="email" placeholder="Enter your email" />
                                        </div>
                                        <Button>Get Started</Button>
                                    </div>
                                    <div className="relative my-4 flex items-center justify-center overflow-hidden">
                                        <Separator />
                                        <div className="px-2 text-center bg-background text-sm">OR</div>
                                        <Separator />
                                    </div>
                                    <div className="grid w-full gap-2">
                                        <Button variant="outline">
                                            <svg
                                                stroke="currentColor"
                                                fill="currentColor"
                                                strokeWidth="0"
                                                viewBox="0 0 488 512"
                                                height="1em"
                                                width="1em"
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-5 w-5"
                                            >
                                                <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                                            </svg>
                                            Sign up with Google
                                        </Button>
                                        <Button variant="outline">
                                            <svg
                                                stroke="currentColor"
                                                fill="currentColor"
                                                strokeWidth="0"
                                                viewBox="0 0 512 512"
                                                height="1em"
                                                width="1em"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path d="M391.17,103.47H352.54v109.7h38.63ZM285,103H246.37V212.75H285ZM120.83,0,24.31,91.42V420.58H140.14V512l96.53-91.42h77.25L487.69,256V0ZM449.07,237.75l-77.22,73.12H294.61l-67.6,64v-64H140.14V36.58H449.07Z"></path>
                                            </svg>
                                            Sign up with Twitch
                                        </Button>
                                        <Button variant="outline">
                                            <svg
                                                stroke="currentColor"
                                                fill="currentColor"
                                                strokeWidth="0"
                                                viewBox="0 0 512 512"
                                                height="1em"
                                                width="1em"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
                                            </svg>
                                            Sign up with Twitter
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="max-w-xs w-full shadow-md shadow-border/70">
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold tracking-tight">
                                    Pro Plan
                                </CardTitle>
                                <CardDescription>
                                    For teams that need advanced scheduling tools to streamline workflows
                                    and enhance collaboration, ensuring every meeting is productive and on
                                    track.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground flex items-end leading-6">
                                <span className="text-4xl leading-none font-bold text-foreground">
                                    $20
                                </span>
                                <span className="ml-0.5 mr-1.5">/mo</span>
                                <Tooltip>
                                    <TooltipTrigger className="mb-1">
                                        <CircleHelpIcon className="h-4 w-4" />
                                    </TooltipTrigger>
                                    <TooltipContent className="max-w-xs">
                                        <p>
                                            Seats are required for users to connect calendars and create
                                            Calendly links to help book meetings - meeting invitees do not
                                            require an account or seat.
                                        </p>
                                    </TooltipContent>
                                </Tooltip>
                            </CardContent>
                            <CardFooter className="mt-2 flex justify-between">
                                <Button size="lg" className="w-full">
                                    Try for free
                                </Button>
                            </CardFooter>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width1">
                        <Card className="w-full max-w-3xl shadow-none bg-muted py-10">
                            <CardHeader className="px-8">
                                <CardTitle className="mb-1 text-4xl font-semibold tracking-tighter">
                                    Power up your scheduling
                                </CardTitle>
                                <CardDescription className="text-base text-muted-foreground">
                                    Get started with the world&apos;s leading Scheduling Automation
                                    Platform in seconds - for free.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="mt-2 flex flex-row gap-2 px-8">
                                <Button>Sign up for free</Button>
                                <Button variant="outline">Get a demo</Button>
                            </CardContent>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="w-full max-w-xs shadow-none py-0 gap-0">
                            <CardHeader className="flex flex-row items-center justify-between py-2.5 -mr-1">
                                <Item className="w-full p-0 gap-2.5">
                                    <ItemMedia>
                                        <img
                                            src="https://github.com/shadcn.png"
                                            className="h-8 w-8 rounded-full bg-secondary object-contain"
                                            alt=""
                                            height={32}
                                            width={32}
                                        />
                                    </ItemMedia>
                                    <ItemContent className="gap-0">
                                        <ItemTitle>shadcn</ItemTitle>
                                        <ItemDescription className="text-xs">@shadcn</ItemDescription>
                                    </ItemContent>
                                    <ItemActions className="-me-1">
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontalIcon />
                                        </Button>
                                    </ItemActions>
                                </Item>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="relative aspect-video bg-muted border-y" />
                                <div className="py-5 px-6">
                                    <h2 className="font-semibold">Exploring New Horizons</h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Had an amazing time discovering hidden gems! 🌄 Can&apos;t wait to
                                        share more from this journey.{" "}
                                        <span className="text-blue-500">#Wanderlust</span>{" "}
                                        <span className="text-blue-500">#NatureLovers</span>
                                    </p>
                                </div>
                            </CardContent>
                            <CardFooter className="border-t flex px-2 pb-0 py-2!">
                                <Button variant="ghost" className="grow shrink-0 text-muted-foreground">
                                    <HeartIcon /> <span className="hidden sm:inline">Like</span>
                                </Button>
                                <Button variant="ghost" className="grow shrink-0 text-muted-foreground">
                                    <MessageCircleIcon />
                                    <span className="hidden sm:inline">Comment</span>
                                </Button>
                                <Button variant="ghost" className="grow shrink-0 text-muted-foreground">
                                    <ShareIcon /> <span className="hidden sm:inline">Share</span>
                                </Button>
                            </CardFooter>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="max-w-xs shadow-none gap-0 pt-0">
                            <CardHeader className="py-4 px-5 flex flex-row items-center gap-3 font-semibold">
                                <div className="h-8 w-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full">
                                    <Shapes className="h-5 w-5" />
                                </div>
                                Shadcn UI Blocks
                            </CardHeader>

                            <CardContent className="mt-1 text-[15px] text-muted-foreground px-5">
                                <p>
                                    Explore a collection of Shadcn UI blocks and components, ready to
                                    preview and copy.
                                </p>
                                <div className="mt-5 w-full aspect-video bg-muted rounded-xl" />
                            </CardContent>

                            <CardFooter className="mt-6">
                                <Button className="/blocks">
                                    Explore Blocks <ArrowRight />
                                </Button>
                            </CardFooter>
                        </Card>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Card className="relative w-full max-w-sm bg-muted/70 shadow-none border-none gap-0 pt-0 pb-4">
                            <Quote className="absolute top-3 right-2 h-16 w-16 text-foreground/10 stroke-[1.5px]" />
                            <CardHeader className="py-5">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[15px] leading-none font-semibold">
                                            shadcn
                                        </span>
                                        <span className="text-sm leading-none text-muted-foreground">
                                            @shadcn
                                        </span>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-[15px] text-muted-foreground">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                                    ullamcorper, augue at commodo interdum, erat dolor egestas eros, eu
                                    finibus turpis nunc at purus. Sed elementum rutrum nibh, a egestas
                                    turpis porttitor eu.
                                </p>
                            </CardContent>
                        </Card>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Slider</h2>
                {/* ------------------------------ Slider ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Slider
                            defaultValue={[50]}
                            max={100}
                            step={1}
                            className={cn("max-w-sm", className)}
                            {...props}
                        />
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Slider
                            defaultValue={[50]}
                            max={100}
                            step={1}
                            className="max-w-sm data-disabled:cursor-not-allowed data-disabled:opacity-50"
                            disabled
                        />
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="grid gap-6 max-w-sm w-full mx-auto">
                            <Slider defaultValue={[50]} max={100} step={1} size="base" />
                            <Slider defaultValue={[50]} max={100} step={1} size="medium" />
                            <Slider defaultValue={[50]} max={100} step={1} size="large" />
                        </div>
                    </Showcase>

                    <Showcase title="Buttons – With Full Width">
                        <div className="grid gap-6 max-w-sm w-full mx-auto">
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-green-500"
                                thumbClassName="bg-white"
                            />
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-indigo-500"
                                thumbClassName="bg-white"
                            />
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-rose-500"
                                thumbClassName="bg-white"
                            />
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="grid gap-6 max-w-sm w-full mx-auto">
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-green-500"
                                trackClassName="h-2 rounded-none"
                                thumbClassName="rounded-none bg-white"
                            />
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-indigo-500"
                                trackClassName="h-2 rounded-[2px]"
                                thumbClassName="rounded-[2px] bg-white"
                            />
                            <Slider
                                defaultValue={[50]}
                                max={100}
                                step={1}
                                rangeClassName="bg-rose-500"
                                trackClassName="h-2"
                                thumbClassName="bg-white"
                            />
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="w-full max-w-sm flex items-center gap-2">
                            <Slider value={progress} onValueChange={setProgress} max={100} step={1} />
                            <span className="w-[5ch]">{progress[0]}%</span>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="relative w-full flex flex-col items-center max-w-sm">
                            <SliderRadixPrimitive.Root
                                defaultValue={progress}
                                max={100}
                                step={1}
                                onValueChange={setProgress}
                                className="relative flex w-full touch-none select-none items-center"
                            >
                                <SliderTrack className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                                    <SliderRange className="absolute h-full bg-primary" />
                                </SliderTrack>

                                <SliderThumb className="h-6 w-6 flex items-center justify-center rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                    <Settings2 className="h-3.5 w-3.5" />
                                </SliderThumb>
                            </SliderRadixPrimitive.Root>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="max-w-sm w-full">
                            <Slider
                                defaultValue={playbackTime}
                                max={duration}
                                step={1}
                                onValueChange={setPlaybackTime}
                            />
                            <div className="mt-1 flex justify-between text-xs font-medium text-muted-foreground">
                                <span>{Math.floor(playbackTime[0] / 60)}:{String(playbackTime[0] % 60).padStart(2, '0')}</span>
                                <span>{Math.floor(duration / 60)}:{String(duration % 60).padStart(2, '0')}</span>
                            </div>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="w-full max-w-sm">
                            <Slider defaultValue={[1]} max={2} step={1} />
                            <div className="mt-2 -mx-1.5 flex items-center justify-between text-muted-foreground text-xs">
                                {ramExpansions.map((expansion) => (
                                    <span key={expansion}>{expansion}</span>
                                ))}
                            </div>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="relative w-full flex flex-col items-center max-w-sm">
                            <SliderRadixPrimitive.Root
                                defaultValue={progress}
                                max={100}
                                step={1}
                                onValueChange={setProgress}
                                className="relative flex w-full touch-none select-none items-center"
                            >
                                <SliderRadixPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                                    <SliderRadixPrimitive.Range className="absolute h-full bg-primary" />
                                </SliderRadixPrimitive.Track>

                                <SliderRadixPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                    {/* Sticky label */}
                                    <Badge className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 -top-4">
                                        {progress[0]}%
                                    </Badge>
                                </SliderRadixPrimitive.Thumb>
                            </SliderRadixPrimitive.Root>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="relative w-full flex flex-col items-center max-w-sm">
                            <SliderRadixPrimitive.Root
                                defaultValue={progress}
                                max={100}
                                step={1}
                                onValueChange={setProgress}
                                className="relative flex w-full touch-none select-none items-center"
                            >
                                <SliderRadixPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                                    <SliderRadixPrimitive.Range className="absolute h-full bg-primary" />
                                </SliderRadixPrimitive.Track>

                                <SliderRadixPrimitive.Thumb className="group block h-4 w-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                    {/* Sticky label */}
                                    <Badge className="scale-0 group-hover:scale-100 transition-transform absolute left-1/2 -translate-x-1/2 -translate-y-1/2 -top-4">
                                        {progress[0]}%
                                    </Badge>
                                </SliderRadixPrimitive.Thumb>
                            </SliderRadixPrimitive.Root>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="relative w-full flex flex-col items-center max-w-sm">
                            <SliderRadixPrimitive.Root
                                defaultValue={progress}
                                max={100}
                                step={1}
                                onValueChange={setProgress}
                                className="relative flex w-full touch-none select-none items-center"
                            >
                                <SliderRadixPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                                    <SliderRadixPrimitive.Range className="absolute h-full bg-primary" />
                                </SliderRadixPrimitive.Track>

                                <SliderRadixPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                    {/* Sticky label */}
                                    <Badge className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 -top-5 overflow-visible">
                                        <span>{progress[0]}%</span>
                                        {/* Arrow */}
                                        <div className="absolute border-[6px] left-1/2 -translate-x-1/2 border-transparent border-t-primary top-full" />
                                    </Badge>
                                </SliderRadixPrimitive.Thumb>
                            </SliderRadixPrimitive.Root>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Slider
                            defaultValue={[50]}
                            max={100}
                            value={value1}
                            onValueChange={setValue1}
                            step={1}
                            orientation="vertical"
                            className="w-fit mx-auto h-40"
                        />
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="w-full max-w-sm mx-auto">
                            <div className="w-full flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">0</span>
                                <Slider value={value2} onValueChange={setValue2} max={100} step={1} />
                                <span className="text-sm text-muted-foreground">100</span>
                            </div>
                            <p className="mt-2 text-center text-sm text-muted-foreground">
                                {from} - {to}
                            </p>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="w-full max-w-sm mx-auto">
                            <div className="w-full flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">0</span>
                                <Slider value={value3} onValueChange={setValue3} max={100} step={1} />
                                <span className="text-sm text-muted-foreground">100</span>
                            </div>
                            <p className="mt-2 text-center text-sm text-muted-foreground">
                                {value3.join(" - ")}
                            </p>
                        </div>
                    </Showcase>
                </div>

                <h2 className="text-4xl font-bold text-center">Select</h2>
                {/* ------------------------------ Select ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    <SelectItem value="apple">Apple</SelectItem>
                                    <SelectItem value="banana">Banana</SelectItem>
                                    <SelectItem value="blueberry">Blueberry</SelectItem>
                                    <SelectItem value="grapes">Grapes</SelectItem>
                                    <SelectItem value="pineapple">Pineapple</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select defaultValue="apple">
                            <SelectTrigger className="w-44 bg-indigo-600/25 dark:text-white text-indigo-600 border-none shadow-none">
                                <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup className="[&_div:focus]:bg-indigo-600 [&_div:focus]:text-white">
                                    <SelectLabel>Fruits</SelectLabel>
                                    <SelectItem value="apple">Apple</SelectItem>
                                    <SelectItem value="banana">Banana</SelectItem>
                                    <SelectItem value="blueberry">Blueberry</SelectItem>
                                    <SelectItem value="grapes">Grapes</SelectItem>
                                    <SelectItem value="pineapple">Pineapple</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select defaultValue="apple">
                            <SelectTrigger className="w-44 border-none hover:bg-accent shadow-none">
                                <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    <SelectItem value="apple">Apple</SelectItem>
                                    <SelectItem value="banana">Banana</SelectItem>
                                    <SelectItem value="blueberry">Blueberry</SelectItem>
                                    <SelectItem value="grapes">Grapes</SelectItem>
                                    <SelectItem value="pineapple">Pineapple</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select>
                            <SelectTrigger
                                className={cn(
                                    "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs ring-offset-background placeholder:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
                                    "w-44"
                                )}
                            >
                                <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    <SelectItem value="apple">Apple</SelectItem>
                                    <SelectItem value="banana">Banana</SelectItem>
                                    <SelectItem value="blueberry">Blueberry</SelectItem>
                                    <SelectItem value="grapes">Grapes</SelectItem>
                                    <SelectItem value="pineapple">Pineapple</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="flex items-center justify-center gap-5">
                            <div className="w-28">
                                <Label className="mb-2 block">Rectangular</Label>
                                <Select defaultValue="apple">
                                    <SelectTrigger className="rounded-none">
                                        <SelectValue placeholder="Select a fruit" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            <SelectItem value="apple">Apple</SelectItem>
                                            <SelectItem value="banana">Banana</SelectItem>
                                            <SelectItem value="blueberry">Blueberry</SelectItem>
                                            <SelectItem value="grapes">Grapes</SelectItem>
                                            <SelectItem value="pineapple">Pineapple</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="w-28">
                                <Label className="mb-2 block">Circular</Label>
                                <Select defaultValue="apple">
                                    <SelectTrigger className="rounded-full">
                                        <SelectValue placeholder="Select a fruit" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            <SelectItem value="apple">Apple</SelectItem>
                                            <SelectItem value="banana">Banana</SelectItem>
                                            <SelectItem value="blueberry">Blueberry</SelectItem>
                                            <SelectItem value="grapes">Grapes</SelectItem>
                                            <SelectItem value="pineapple">Pineapple</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select value={value} onValueChange={setValue}>
                            <SelectTrigger className="w-[180px]">
                                <div className="flex items-center gap-2 [&_svg]:h-4 [&_svg]:w-4">
                                    <SelectValue placeholder="Select a fruit" />
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    {fruits.map((fruit) => (
                                        <SelectItem key={fruit.value} value={fruit.value}>
                                            <div className="flex items-center gap-2">
                                                <fruit.icon className="h-4 w-4" /> {fruit.label}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select>
                            <SelectTrigger
                                className={cn(
                                    "aria-invalid:border-destructive aria-invalid:ring-destructive w-full",
                                    className
                                )}
                            >
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="item1">
                                    Item1
                                </SelectItem>
                                <SelectItem value="item2">
                                    Item2
                                </SelectItem>
                                <SelectItem value="item3">
                                    Item3
                                </SelectItem>
                                <SelectItem value="item4">
                                    Item4
                                </SelectItem>
                                <SelectItem value="item5">
                                    Item5
                                </SelectItem>
                            </SelectContent>
                            <Button type="submit">Submit</Button>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select value={theme} onValueChange={setTheme}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Themes</SelectLabel>
                                    <SelectItem value="light">
                                        <div className="flex items-center gap-2">
                                            <SunIcon className="h-4 w-4" />
                                            Light
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="dark">
                                        <div className="flex items-center gap-2">
                                            <MoonIcon className="h-4 w-4" />
                                            Dark
                                        </div>
                                    </SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <div className="grid sm:grid-cols-2 gap-3 w-full">
                            <div className="grow">
                                <Label className="mb-2 block">Popper (Default)</Label>
                                <Select defaultValue="apple">
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a fruit" />
                                    </SelectTrigger>
                                    <SelectContent position="popper">
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            <SelectItem value="apple">Apple</SelectItem>
                                            <SelectItem value="banana">Banana</SelectItem>
                                            <SelectItem value="blueberry">Blueberry</SelectItem>
                                            <SelectItem value="grapes">Grapes</SelectItem>
                                            <SelectItem value="pineapple">Pineapple</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grow">
                                <Label className="mb-2 block">Item Aligned</Label>
                                <Select defaultValue="apple">
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a fruit" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            <SelectItem value="apple">Apple</SelectItem>
                                            <SelectItem value="banana">Banana</SelectItem>
                                            <SelectItem value="blueberry">Blueberry</SelectItem>
                                            <SelectItem value="grapes">Grapes</SelectItem>
                                            <SelectItem value="pineapple">Pineapple</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select>
                            <SelectTrigger className="w-[280px]">
                                <SelectValue placeholder="Select a timezone" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>North America</SelectLabel>
                                    <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
                                    <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
                                    <SelectItem value="mst">Mountain Standard Time (MST)</SelectItem>
                                    <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
                                    <SelectItem value="akst">Alaska Standard Time (AKST)</SelectItem>
                                    <SelectItem value="hst">Hawaii Standard Time (HST)</SelectItem>
                                </SelectGroup>
                                <SelectGroup>
                                    <SelectLabel>Europe & Africa</SelectLabel>
                                    <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
                                    <SelectItem value="cet">Central European Time (CET)</SelectItem>
                                    <SelectItem value="eet">Eastern European Time (EET)</SelectItem>
                                    <SelectItem value="west">
                                        Western European Summer Time (WEST)
                                    </SelectItem>
                                    <SelectItem value="cat">Central Africa Time (CAT)</SelectItem>
                                    <SelectItem value="eat">East Africa Time (EAT)</SelectItem>
                                </SelectGroup>
                                <SelectGroup>
                                    <SelectLabel>Asia</SelectLabel>
                                    <SelectItem value="msk">Moscow Time (MSK)</SelectItem>
                                    <SelectItem value="ist">India Standard Time (IST)</SelectItem>
                                    <SelectItem value="cst_china">China Standard Time (CST)</SelectItem>
                                    <SelectItem value="jst">Japan Standard Time (JST)</SelectItem>
                                    <SelectItem value="kst">Korea Standard Time (KST)</SelectItem>
                                    <SelectItem value="ist_indonesia">
                                        Indonesia Central Standard Time (WITA)
                                    </SelectItem>
                                </SelectGroup>
                                <SelectGroup>
                                    <SelectLabel>Australia & Pacific</SelectLabel>
                                    <SelectItem value="awst">
                                        Australian Western Standard Time (AWST)
                                    </SelectItem>
                                    <SelectItem value="acst">
                                        Australian Central Standard Time (ACST)
                                    </SelectItem>
                                    <SelectItem value="aest">
                                        Australian Eastern Standard Time (AEST)
                                    </SelectItem>
                                    <SelectItem value="nzst">New Zealand Standard Time (NZST)</SelectItem>
                                    <SelectItem value="fjt">Fiji Time (FJT)</SelectItem>
                                </SelectGroup>
                                <SelectGroup>
                                    <SelectLabel>South America</SelectLabel>
                                    <SelectItem value="art">Argentina Time (ART)</SelectItem>
                                    <SelectItem value="bot">Bolivia Time (BOT)</SelectItem>
                                    <SelectItem value="brt">Brasilia Time (BRT)</SelectItem>
                                    <SelectItem value="clt">Chile Standard Time (CLT)</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                    <Showcase title="Buttons – With Full Width">
                        <Select value={value} onValueChange={setValue}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    <SelectItem value="apple">Apple</SelectItem>
                                    <SelectItem value="banana">Banana</SelectItem>
                                    <SelectItem value="blueberry">Blueberry</SelectItem>
                                    <SelectItem value="grapes">Grapes</SelectItem>
                                    <SelectItem value="pineapple">Pineapple</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Dialog</h2>
                {/* ------------------------------ Dialog ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline">Share</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Share link</DialogTitle>
                                    <DialogDescription>
                                        Anyone who has this link will be able to view this.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="flex items-center gap-2">
                                    <div className="grid flex-1 gap-2">
                                        <Label htmlFor="link" className="sr-only">
                                            Link
                                        </Label>
                                        <Input
                                            id="link"
                                            defaultValue="https://ui.shadcn.com/docs/installation"
                                            readOnly
                                        />
                                    </div>
                                </div>
                                <DialogFooter className="sm:justify-start">
                                    <DialogClose asChild>
                                        <Button type="button" variant="secondary">
                                            Close
                                        </Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </Showcase>
                </div>
                <h2 className="text-4xl font-bold text-center">Drawer</h2>
                {/* ------------------------------ Drawer ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Drawer>
                            <DrawerTrigger asChild>
                                <Button variant="outline">Open Drawer</Button>
                            </DrawerTrigger>
                            <DrawerContent>
                                <div className="mx-auto w-full max-w-sm">
                                    <DrawerHeader>
                                        <DrawerTitle>Move Goal</DrawerTitle>
                                        <DrawerDescription>Set your daily activity goal.</DrawerDescription>
                                    </DrawerHeader>
                                    <div className="p-4 pb-0">
                                        <div className="flex items-center justify-center space-x-2">
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-8 w-8 shrink-0 rounded-full"
                                                onClick={() => onClick(-10)}
                                                disabled={goal <= 200}
                                            >
                                                <Minus />
                                                <span className="sr-only">Decrease</span>
                                            </Button>
                                            <div className="flex-1 text-center">
                                                <div className="text-7xl font-bold tracking-tighter">
                                                    {goal}
                                                </div>
                                                <div className="text-muted-foreground text-[0.70rem] uppercase">
                                                    Calories/day
                                                </div>
                                            </div>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-8 w-8 shrink-0 rounded-full"
                                                onClick={() => onClick(10)}
                                                disabled={goal >= 400}
                                            >
                                                <Plus />
                                                <span className="sr-only">Increase</span>
                                            </Button>
                                        </div>
                                        <div className="mt-3 h-[120px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={data}>
                                                    <Bar
                                                        dataKey="goal"
                                                        style={
                                                            {
                                                                fill: "hsl(var(--foreground))",
                                                                opacity: 0.9,
                                                            } as React.CSSProperties
                                                        }
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                    <DrawerFooter>
                                        <Button>Submit</Button>
                                        <DrawerClose asChild>
                                            <Button variant="outline">Cancel</Button>
                                        </DrawerClose>
                                    </DrawerFooter>
                                </div>
                            </DrawerContent>
                        </Drawer>
                    </Showcase>
                </div>

                <h2 className="text-4xl font-bold text-center">Sheet</h2>
                {/* ------------------------------ Sheet ------------------------------ */}
                <div className="h-full flex flex-wrap gap-10 justify-center">
                    <Showcase title="Buttons – With Full Width">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline">Open</Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Edit profile</SheetTitle>
                                    <SheetDescription>
                                        Make changes to your profile here. Click save when you&apos;re done.
                                    </SheetDescription>
                                </SheetHeader>
                                <div className="grid flex-1 auto-rows-min gap-6 px-4">
                                    <div className="grid gap-3">
                                        <Label htmlFor="sheet-demo-name">Name</Label>
                                        <Input id="sheet-demo-name" />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="sheet-demo-username">Username</Label>
                                        <Input id="sheet-demo-username" />
                                    </div>
                                </div>
                                <SheetFooter>
                                    <Button type="submit">Save changes</Button>
                                    <SheetClose asChild>
                                        <Button variant="outline">Close</Button>
                                    </SheetClose>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </Showcase>

                    {/* Filters Sheet */}
                    <Showcase title="Filters Sheet">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="w-10 h-10 p-0 rounded-sm">
                                    <img
                                        src="src/assets/filter-06.svg"
                                        alt="Filter"
                                        className="w-5 h-5"
                                    />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Filterlar</SheetTitle>
                                    <SheetDescription>
                                    </SheetDescription>
                                </SheetHeader>
                                <div className="grid flex-1 auto-rows-min gap-6 px-4">
                                    <div className="grid gap-3">
                                        <Label htmlFor="select-area">Hududni tanlang</Label>
                                        <Select>
                                            <SelectTrigger className="w-full py-5 rounded-sm bg-input " id="select-area">
                                                <SelectValue placeholder="Barchasi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectItem value="value-1">Mirzo Ulug'bek tumani</SelectItem>
                                                    <SelectItem value="value-2">Uchtepa tumani</SelectItem>
                                                    <SelectItem value="value-3">Chilonzor tumani</SelectItem>
                                                    <SelectItem value="value-4">Sergeli tumani</SelectItem>
                                                    <SelectItem value="value-5">Mirobod tumani</SelectItem>
                                                    <SelectItem value="value-6">Shayxontoxur tumani</SelectItem>
                                                    <SelectItem value="value-7">Yunusobod tumani</SelectItem>
                                                    <SelectItem value="value-8">Yakkasaroy tumani</SelectItem>
                                                    <SelectItem value="value-9">Olmazor tumani</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="select-profession">Mutaxasislik turini tanlang</Label>
                                        <Select>
                                            <SelectTrigger className="w-full py-5 rounded-sm bg-input " id="select-profession">
                                                <SelectValue placeholder="Barchasi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectItem value="value-1">Jarroh</SelectItem>
                                                    <SelectItem value="value-2">Kardiolog</SelectItem>
                                                    <SelectItem value="value-3">Terapevt</SelectItem>
                                                    <SelectItem value="value-4">Urolog</SelectItem>
                                                    <SelectItem value="value-5">Pediatr</SelectItem>
                                                    <SelectItem value="value-6">Ginekolog</SelectItem>
                                                    <SelectItem value="value-7">Endokrinolog</SelectItem>
                                                    <SelectItem value="value-8">Ankoginekolog</SelectItem>
                                                    <SelectItem value="value-9">Dermatolog</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="select-experience">Tajriba</Label>
                                        <Select>
                                            <SelectTrigger className="w-full py-5 rounded-sm bg-input " id="select-experience">
                                                <SelectValue placeholder="Barchasi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectItem value="value-1">3 yil</SelectItem>
                                                    <SelectItem value="value-2">5 yil</SelectItem>
                                                    <SelectItem value="value-3">10 yil</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <Label htmlFor="select-sum">Konsultatsiya Narxi (1daqiqa/UZS)</Label>
                                        <div className="flex gap-3">
                                            <Select>
                                                <SelectTrigger className="w-1/2 py-5 rounded-sm bg-input " id="select-sum">
                                                    <SelectValue placeholder="0.00 UZS" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        <SelectItem value="value-1">0.00 UZS</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                            <Select>
                                                <SelectTrigger className="w-1/2 py-5 rounded-sm bg-input " id="select-sum">
                                                    <SelectValue placeholder="0.00 UZS" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        <SelectItem value="value-1">0.00 UZS</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="radio">Konsultatsiya turi</Label>
                                        <RadioGroup defaultValue="ofline" id="radio">
                                            <div className="flex items-center gap-3">
                                                <RadioGroupItem value="ofline" id="r1" />
                                                <Label htmlFor="r1">Offline</Label>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <RadioGroupItem value="online" id="r2" />
                                                <Label htmlFor="r2">Online</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="sheet-demo-username">Doctor reytingi</Label>
                                        <Rating />
                                    </div>
                                </div>
                                <SheetFooter>
                                    <Button className="w-full py-6 text-primary bg-primary/20 hover:bg-primary/30">
                                        Barchasini tozalash
                                    </Button>
                                    <Button className="w-full py-6 text-white bg-primary hover:bg-primary/80">
                                        Qo'llash
                                    </Button>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </Showcase>
                </div>
            </div>
        </div>
    );
};

export default UiPart;
