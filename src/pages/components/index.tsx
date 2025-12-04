import { AccordionItem, AccordionContent, AccordionTrigger, Accordion, AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui';
import { CircleFadingArrowUp, ExternalLink, OctagonAlert, Plus, Rocket, Trash, X, Zap } from 'lucide-react';
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"
import { buttonVariants } from '@/lib/helpers/button-variants';
import Button from '@/components/ui/button';
import Badge from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const AllComponents = () => {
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
                "Yes. It comes with default styles that matches the other components' aesthetic.",
            icon: Zap,
            disabled: false,
        },
        {
            title: "Is it animated?",
            content:
                "Yes. It's animated by default, but you can disable it if you prefer.",
            icon: Zap,
            disabled: false,
        },
    ];
    return (
        <div className='w-full min-h-screen flex flex-col gap-15'>
            {/* ------------------------ Accordion ------------------------- */}
            <div className="flex flex-col gap-10 justify-center items-center">
                <h2 className='text-5xl font-semibold text-slate-900'>Accordion</h2>
                <section className="w-full min-h-50 flex-wrap grid grid-cols-2 px-5">
                    {/* ------------------------ 1) Default accordion ------------------------- */}
                    <Accordion type="single" collapsible className="max-w-lg my-4 w-full">
                        {items.map(({ title, content }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* ------------------------ 2) Outline accordion ------------------------- */}
                    <Accordion
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full space-y-2"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border last:border-b rounded-md px-4"
                            >
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* ------------------------ 3) Box accordion ------------------------- */}
                    <Accordion type="single" collapsible className="max-w-lg my-4 w-full">
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border border-b-0 last:border-b first:rounded-t-md last:rounded-b-md px-4"
                            >
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* ------------------------ 4) Contained accordion ------------------------- */}
                    <Accordion
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full space-y-2"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border-none rounded-md px-4 bg-secondary"
                            >
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* ------------------------ 5) Box Contained accordion ------------------------- */}
                    <Accordion type="single" collapsible className="max-w-lg my-4 w-full">
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="last:border-none first:rounded-t-md last:rounded-b-md px-4 bg-muted"
                            >
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* ------------------------ 6) Tabs accordion -----------------------  */}
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="item-0"
                        className="max-w-lg my-4 w-full space-y-2"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border-none rounded-md px-4 data-[state=open]:bg-secondary"
                            >
                                <AccordionTrigger className="data-[state=closed]:py-2">
                                    {title}
                                </AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Highlight active item */}
                    <Accordion
                        defaultValue="item-0"
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="data-[state=open]:border-b-2 data-[state=open]:border-indigo-600 dark:data-[state=open]:border-indigo-500"
                            >
                                <AccordionTrigger className="data-[state=open]:text-indigo-600 dark:data-[state=open]:text-indigo-500">
                                    {title}
                                </AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Multiple expanded at a time */}
                    <Accordion
                        defaultValue={["item-0", "item-1"]}
                        type="multiple"
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Expand icon */}
                    <Accordion
                        defaultValue="item-0"
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionPrimitive.Header className="flex">
                                    <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-45 text-sm">
                                        {title}
                                        <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200" />
                                    </AccordionPrimitive.Trigger>
                                </AccordionPrimitive.Header>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Icons */}
                    <Accordion
                        defaultValue="item-0"
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content, icon: Icon }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger>
                                    <div className="flex items-start gap-3">
                                        <Icon />
                                        {title}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Media Content */}
                    <Accordion
                        defaultValue="item-0"
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content, icon: Icon }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger>
                                    <div className="flex items-start gap-3">
                                        <Icon />
                                        {title}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    {content}
                                    <div className="mt-4 w-full aspect-18/9 bg-muted rounded-xl" />
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Disabled Item */}
                    <Accordion
                        defaultValue="item-0"
                        type="single"
                        collapsible
                        className="max-w-lg my-4 w-full"
                    >
                        {items.map(({ title, content, icon: Icon, disabled }, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger
                                    disabled={disabled}
                                    className={cn({
                                        "opacity-50": disabled,
                                    })}
                                >
                                    <div className="flex items-start gap-3">
                                        <Icon />
                                        {title}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>{content}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </section>
            </div>

            {/* ------------------------ Alert Dialog ------------------------- */}
            <div className="flex flex-col gap-10 justify-center items-center">
                <h2 className='text-5xl font-semibold text-slate-900'>Alert Dialog</h2>
                <section className="w-full min-h-50 flex px-5 gap-5 justify-around">
                    {/* Default */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline">Show Dialog</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription className="text-[15px]">
                                    This action cannot be undone. This will permanently delete your
                                    account and remove your data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* With Icon */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline">Show Dialog</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>
                                    <div className="mx-auto sm:mx-0 mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                        <OctagonAlert className="h-5 w-5 text-destructive" />
                                    </div>
                                    Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-[15px]">
                                    This action cannot be undone. This will permanently delete your
                                    account and remove your data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* Destructive */}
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
                                <AlertDialogDescription className="text-[15px] text-center">
                                    This action cannot be undone. This will permanently delete your
                                    account and remove your data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="mt-2 sm:justify-center">
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    className={buttonVariants({ variant: "destructive" })}
                                >
                                    Continue
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* Info */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline">Show Dialog</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <div className="mx-auto sm:mx-0 mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                                    <CircleFadingArrowUp className="h-[18px] w-[18px] text-primary" />
                                </div>
                                <AlertDialogTitle className="text-2xl font-bold tracking-tight">
                                    New Software Update Available
                                </AlertDialogTitle>
                                <AlertDialogDescription className="mt-3! text-[15px]">
                                    A new software update is available for your device. Please update to
                                    the latest version to continue using the app.
                                </AlertDialogDescription>
                                <div className="mt-6! flex flex-wrap gap-2">
                                    <Badge variant="outline" className="py-1">
                                        Faster Performance
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        Advanced Blocks
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        Customized Components
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        UI Revamp
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        Security Improvements
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        Other Improvements
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        Bug Fixes
                                    </Badge>
                                    <Badge variant="outline" className="py-1">
                                        + much more
                                    </Badge>
                                </div>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="mt-4">
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction>
                                    <Rocket /> Update Now
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* Customized Header */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline">Show Dialog</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <div className="-mt-3 -mx-6 border-b pb-3 px-6 flex justify-between items-center">
                                <AlertDialogTitle>Delete Account</AlertDialogTitle>
                                <AlertDialogPrimitive.Cancel
                                    className={buttonVariants({
                                        variant: "ghost",
                                        size: "icon",
                                        className: "h-7! w-7!",
                                    })}
                                >
                                    <X />
                                </AlertDialogPrimitive.Cancel>
                            </div>
                            <AlertDialogHeader className="pt-2">
                                <AlertDialogTitle>
                                    <div className="mx-auto sm:mx-0 mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                        <OctagonAlert className="h-5 w-5 text-destructive" />
                                    </div>
                                    Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-[15px]">
                                    This action cannot be undone. This will permanently delete your
                                    account and remove your data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="mt-2">
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    {/* Customized Footer */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline">Show Dialog</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="overflow-hidden">
                            <AlertDialogHeader className="pb-4">
                                <AlertDialogTitle>
                                    <div className="mx-auto sm:mx-0 mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-destructive/10">
                                        <OctagonAlert className="h-5 w-5 text-destructive" />
                                    </div>
                                    Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-[15px]">
                                    This action cannot be undone. This will permanently delete your
                                    account and remove your data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="border-t -mx-6 -mb-6 px-6 py-5">
                                <Button
                                    variant="link"
                                    className="-ml-3 mr-auto text-muted-foreground"
                                >
                                    Learn more <ExternalLink />
                                </Button>
                                <AlertDialogCancel>
                                    <X /> Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                    className={buttonVariants({ variant: "destructive" })}
                                >
                                    <Trash />
                                    Continue
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </section>
            </div>

            <div className="flex flex-col gap-10 justify-center items-center">
                <h2 className='text-5xl font-semibold text-slate-900'>Alert</h2>
                <section className="w-full min-h-50 flex px-5 gap-5 justify-around">

                </section>
            </div>
        </div>
    )
}

export default AllComponents