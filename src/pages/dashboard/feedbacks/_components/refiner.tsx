import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
	Rating,
	Switch,
} from "@/components";
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import type { IFeedbacksSchema } from "../schema";
import { feedbacksSchema } from "../schema";

interface RefinerDrawerProps {
	isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
	const { queryParams, addQueryParams, clearQueryParams } = useQueryParamUtils();
	const { t } = useTranslation();

	const [activeQuery, setActiveQuery] = useState(0);

	// State to control sheet open/close
	const [open, setOpen] = useState(false);

	const form = useForm<IFeedbacksSchema>({
		resolver: zodResolver(feedbacksSchema),
		defaultValues: {
			isPublic: !!queryParams.isPublic,
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
		},
	});

	useEffect(() => {
		form.reset({
			isPublic: !!queryParams.isPublic,
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
		});

		const activeParams = [queryParams.isPublic, queryParams.rating];

		setActiveQuery(activeParams.filter(Boolean).length);
	}, [queryParams, form]);

	// Watch all form values to determine if filters are applied
	const watchedValues = form.watch();

	// Check if any filter has a non-default value
	const isFilterEmpty =
		!watchedValues.isPublic &&
		(!watchedValues.rating || watchedValues.rating === 0);

	function onApply(values: IFeedbacksSchema): void {
		addQueryParams({
			isPublic: values.isPublic ? "true" : "false",
			rating: values.rating ? values.rating.toString() : "0",
		});
		setOpen(false); // Close the sheet after applying
	}

	function onClear() {
		// Clear all filters by resetting to defaults
		const defaultValues: IFeedbacksSchema = {
			isPublic: false,
			rating: 0,
		};

		form.reset(defaultValues);
		clearQueryParams();
		setOpen(false); // Close the sheet after clearing
	}

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger disabled={isLoading} asChild>
				<Button
					variant="outline"
					disabled={isLoading}
					className="relative w-10 h-9 p-0 rounded-sm"
				>
					<RefinerIcon />
					{activeQuery ? (
						<Badge className="absolute -top-2 -right-2 w-[17.5px] h-[17.5px] rounded-full flex items-center justify-center font-montserrat">
							{activeQuery}
						</Badge>
					) : null}
				</Button>
			</SheetTrigger>
			<SheetContent className="sm:w-500 p-0">
				<SheetHeader className="px-4 py-4">
					<SheetTitle>{t("common.filter.filterDrawerTitle")}</SheetTitle>
					<SheetDescription className="sr-only">
						Feedbacks refiner drawer
					</SheetDescription>
				</SheetHeader>
				<Form {...form}>
					<div className="grid flex-1 auto-rows-min gap-4 px-5 h-full">
						<div className="grid gap-2 mb-3">
							<FormField
								control={form.control}
								name="isPublic"
								render={({ field }) => (
									<FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
										<div className="space-y-0.5">
											<FormLabel>
												{t("landing-parts.pages.drugs.refiner.filterTitle")}
											</FormLabel>
											<FormDescription>
												{t("landing-parts.pages.drugs.refiner.filterDesc")}
											</FormDescription>
										</div>
										<FormControl>
											<Switch checked={field.value} onCheckedChange={field.onChange} />
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<div className="grid gap-2">
							<Label htmlFor="sheet-demo-username" className="font-semibold">
								{t("common.filter.doctorRating")}
							</Label>
							<FormField
								control={form.control}
								name="rating"
								render={({ field }) => (
									<FormItem className="">
										<FormControl>
											<Rating
												value={field.value ?? 0}
												onValueChange={field.onChange}
												Icon={<Star className="px-0.5 w-[30px] h-[30px] text-primary" />}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</div>
					<div className="py-3 space-y-2 px-4">
						<Button
							onClick={onClear}
							variant="outline"
							size="xl"
							disabled={isFilterEmpty}
							className="w-full text-primary font-semibold !bg-[hsla(350,89%,48%,0.1)] hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{t("common.filter.clearAll")}
						</Button>
						<Button
							size="xl"
							onClick={form.handleSubmit(onApply)}
							disabled={isFilterEmpty}
							className="w-full text-white bg-primary font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{t("common.filter.apply")}
						</Button>
					</div>
				</Form>
			</SheetContent>
		</Sheet>
	);
}
