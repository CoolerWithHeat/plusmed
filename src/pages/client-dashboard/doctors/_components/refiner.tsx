/** @format */

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  RadioGroup,
  RadioGroupItem,
  Rating,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import {
  type ISpecialistsSchema,
  specialistsSchema,
} from "@/pages/main-landing/pages/specialists/_components/scheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

interface RefinerDrawerProps {
  isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
  const { queryParams, addQueryParams, clearQueryParams } =
    useQueryParamUtils();
  const { t } = useTranslation();

  const [activeQuery, setActiveQuery] = useState(0);

  // State to control sheet open/close
  const [open, setOpen] = useState(false);

  const form = useForm<ISpecialistsSchema>({
    resolver: zodResolver(specialistsSchema),
    defaultValues: {
      profession: queryParams.profession || "",
      experience: queryParams.experience || "",
      priceFrom: queryParams.priceFrom || "",
      priceTo: queryParams.priceTo || "",
      consultation: queryParams.consultation || "offline",
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
      date: queryParams?.date ? new Date(queryParams?.date) : new Date(),
      sort: (queryParams?.sort as ISpecialistsSchema["sort"]) || "1",
    },
  });

  useEffect(() => {
    form.reset({
      profession: queryParams.profession || "",
      experience: queryParams.experience || "",
      priceFrom: queryParams.priceFrom || "",
      priceTo: queryParams.priceTo || "",
      consultation: queryParams.consultation || "offline",
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
      date: queryParams?.date ? new Date(queryParams?.date) : new Date(),
      sort: (queryParams?.sort as ISpecialistsSchema["sort"]) || "1",
    });

    setActiveQuery(Object.keys(queryParams).length);
  }, [queryParams, form]);

  const EXPERIENCE_OPTIONS = [
    { label: `${t("common.filter.noYetExprience")}`, value: "0" },
    { label: `1 + ${t("common.year")}`, value: "1" },
    { label: `3 + ${t("common.year")}`, value: "3" },
    { label: `5 + ${t("common.year")}`, value: "5" },
    { label: `10 + ${t("common.year")}`, value: "10" },
    { label: `15 + ${t("common.year")}`, value: "15" },
  ] as const;

  // Watch all form values to determine if filters are applied
  const watchedValues = form.watch();

  // Check if any filter has a non-default value
  const isFilterEmpty =
    !watchedValues.profession &&
    !watchedValues.experience &&
    !watchedValues.priceFrom &&
    !watchedValues.priceTo &&
    watchedValues.consultation === "offline" &&
    (!watchedValues.rating || watchedValues.rating === 0) &&
    watchedValues.sort === "1";

  function onApply(values: ISpecialistsSchema): void {
    const filteredValues = Object.entries(values).reduce(
      (acc, [key, value]) => {
        // Include the value if it's not empty and not a default value
        if (value !== "" && value !== 0 && value !== "0") {
          if (value instanceof Date) {
            acc[key] = value.toISOString();
          } else {
            acc[key] = value;
          }
        }

        return acc;
      },
      {} as Record<string, string | number>,
    );

    addQueryParams(filteredValues);
    setOpen(false);
  }

  function onClear() {
    // Clear all filters by resetting to defaults
    const defaultValues: ISpecialistsSchema = {
      profession: "",
      experience: "",
      priceFrom: "",
      priceTo: "",
      consultation: "offline",
      rating: 0,
      date: new Date(),
      sort: "1",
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
        </SheetHeader>
        <Form {...form}>
          <div className="grid flex-1 auto-rows-min gap-4 px-2 md:px-3 lg:px-5">
            <div className="grid gap-4">
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold font-sans">
                      {t("common.filter.byExperience")}
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger
                          className="w-full py-2 rounded-sm"
                          id="select-experience"
                        >
                          <SelectValue
                            placeholder={t("common.filter.selectExperience")}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectGroup>
                          {EXPERIENCE_OPTIONS?.map((experience) => (
                            <SelectItem
                              key={experience.value}
                              value={experience.value}
                            >
                              {experience.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-3">
              <FormLabel className="font-semibold font-sans">
                {t("common.filter.byRating")}
              </FormLabel>
              <div className="flex items-center gap-2 w-full">
                <FormField
                  control={form.control}
                  name="sort"
                  render={({ field }) => {
                    return (
                      <Select
                        value={field.value}
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full py-2 rounded-sm">
                          <SelectValue placeholder="Sort" />
                        </SelectTrigger>
                        <SelectContent align="end">
                          <SelectItem value="1">
                            <div className="flex items-center gap-4">
                              <span>{t("common.filter.byRating")}</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="2">
                            <div className="flex items-center gap-4">
                              <span>{t("common.filter.byPrice")}</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="3">
                            <div className="flex items-center gap-4">
                              <span>{t("common.filter.byExperience")}</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="4">
                            <div className="flex items-center gap-4">
                              <span>{t("common.filter.byReview")}</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    );
                  }}
                />

                <FormField
                  name="date"
                  control={form.control}
                  render={({ field }) => {
                    return (
                      <DatePicker
                        variant="secondary"
                        selected={field.value}
                        onSelect={(selected) => field.onChange(selected)}
                      />
                    );
                  }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 py-1">
              <Label htmlFor="select-sum" className=" font-semibold">
                {t("common.filter.consultationPrice")}
              </Label>
              <div className="flex gap-3">
                <FormField
                  control={form.control}
                  name="priceFrom"
                  render={({ field }) => (
                    <FormItem className="w-1/2">
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full py-3 rounded-sm ">
                            <SelectValue placeholder="0.00 UZS" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="50000">50,000 UZS</SelectItem>
                            <SelectItem value="100000">100,000 UZS</SelectItem>
                            <SelectItem value="150000">150,000 UZS</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="priceTo"
                  render={({ field }) => (
                    <FormItem className="w-1/2">
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full py-3 rounded-sm ">
                            <SelectValue placeholder="0.00 UZS" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="500000">500,000 UZS</SelectItem>
                            <SelectItem value="1000,000">
                              1,000,000 UZS
                            </SelectItem>
                            <SelectItem value="1500000">
                              1,500,000 UZS
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="grid gap-3 py-2">
              <Label htmlFor="radio " className="font-semibold">
                {" "}
                {t("common.filter.consultationType")}
              </Label>
              <FormField
                control={form.control}
                name="consultation"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        id="radio"
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="offline" id="r1" />
                          <Label htmlFor="r1">
                            {t("common.filter.offline")}
                          </Label>
                        </div>
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="online" id="r2" />
                          <Label htmlFor="r2">
                            {t("common.filter.online")}
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem className="">
                    <FormLabel
                      htmlFor="sheet-demo-username"
                      className="font-semibold"
                    >
                      {t("common.filter.doctorRating")}
                    </FormLabel>
                    <FormControl>
                      <Rating
                        value={field.value ?? 0}
                        onValueChange={field.onChange}
                        Icon={
                          <Star className="px-0.5 w-[30px] h-[30px] text-primary" />
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="py-3 space-y-2">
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
            </div>
          </div>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
