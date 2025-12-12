/** @format */

import { SlidersHorizontal, Star } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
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
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
// import { SlidersHorizontal, Star } from "lucide-react";
// import { useForm } from "react-hook-form";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefinerDrawerSchema } from "./zod-scheme";
import type { RefinerDrawerValues } from "./zod-scheme";

// interface FilterFormValues {
//   area: string;
//   profession: string;
//   experience: string;
//   priceFrom: string;
//   priceTo: string;
//   consultation: string;
//   rating: number;
// }

export function RefinerDrawer() {
  const { queryParams, addQueryParams, clearQueryParams } =
    useQueryParamUtils();

  const form = useForm<RefinerDrawerValues>({
    resolver: zodResolver(RefinerDrawerSchema),
    defaultValues: {
      area: queryParams.area || "",
      profession: queryParams.profession || "",
      experience: queryParams.experience || "",
      priceFrom: queryParams.priceFrom || "",
      priceTo: queryParams.priceTo || "",
      consultation: queryParams.consultation || "offline",
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
    },
  });

  useEffect(() => {
    form.reset({
      area: queryParams.area || "",
      profession: queryParams.profession || "",
      experience: queryParams.experience || "",
      priceFrom: queryParams.priceFrom || "",
      priceTo: queryParams.priceTo || "",
      consultation: queryParams.consultation || "offline",
      rating: queryParams.rating ? Number(queryParams.rating) : 0,
    });
  }, [queryParams, form]);

  function onApply(values: RefinerDrawerValues): void {
    const filteredValues = Object.entries(values).reduce(
      (acc, [key, value]) => {
        if (value !== "" && value !== 0) {
          acc[key] = value;
        }
        return acc;
      },
      {} as Record<string, string | number>
    );

    addQueryParams(filteredValues);
    console.log(JSON.stringify(values));
  }

  function onClear() {
    form.reset({
      area: "",
      profession: "",
      experience: "",
      priceFrom: "",
      priceTo: "",
      consultation: "offline",
      rating: 0,
    });
    clearQueryParams();
  }

  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant='outline' className='w-10 h-9 p-0 rounded-sm'>
            <SlidersHorizontal />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filterlar</SheetTitle>
            <SheetDescription></SheetDescription>
          </SheetHeader>
          <Form {...form}>
            <div className='grid flex-1 auto-rows-min gap-3 px-4'>
              <div className='grid gap-3'>
                <Label htmlFor='select-area'>Hududni tanlang</Label>
                <FormField
                  control={form.control}
                  name='area'
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className='w-full py-5 rounded-sm bg-input '
                            id='select-area'>
                            <SelectValue placeholder='Hudud boyicha' />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Mirzo Ulug'bek tumani">
                              Mirzo Ulug'bek tumani
                            </SelectItem>
                            <SelectItem value='Uchtepa tumani'>
                              Uchtepa tumani
                            </SelectItem>
                            <SelectItem value='Chilonzor tumani'>
                              Chilonzor tumani
                            </SelectItem>
                            <SelectItem value='Sergeli tumani'>
                              Sergeli tumani
                            </SelectItem>
                            <SelectItem value='Mirobod tumani'>
                              Mirobod tumani
                            </SelectItem>
                            <SelectItem value='Shayxontoxur tumani'>
                              Shayxontoxur tumani
                            </SelectItem>
                            <SelectItem value='Yunusobod tumani'>
                              Yunusobod tumani
                            </SelectItem>
                            <SelectItem value='Yakkasaroy tumani'>
                              Yakkasaroy tumani
                            </SelectItem>
                            <SelectItem value='Olmazor tumani'>
                              Olmazor tumani
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='grid gap-3'>
                <Label htmlFor='select-profession'>
                  Mutaxasislik turini tanlang
                </Label>
                <FormField
                  control={form.control}
                  name='profession'
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className='w-full py-5 rounded-sm bg-input '
                            id='select-profession'>
                            <SelectValue placeholder='Mutaxasislik boyicha' />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='Jarroh'>Jarroh</SelectItem>
                            <SelectItem value='Kardiolog'>Kardiolog</SelectItem>
                            <SelectItem value='Terapevt'>Terapevt</SelectItem>
                            <SelectItem value='Urolog'>Urolog</SelectItem>
                            <SelectItem value='Pediatr'>Pediatr</SelectItem>
                            <SelectItem value='Ginekolog'>Ginekolog</SelectItem>
                            <SelectItem value='Endokrinolog'>
                              Endokrinolog
                            </SelectItem>
                            <SelectItem value='Ankoginekolog'>
                              Ankoginekolog
                            </SelectItem>
                            <SelectItem value='Dermatolog'>
                              Dermatolog
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='grid gap-3'>
                <Label htmlFor='select-experience'>Tajriba</Label>
                <FormField
                  control={form.control}
                  name='experience'
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className='w-full py-5 rounded-sm bg-input '
                            id='select-experience'>
                            <SelectValue placeholder='Tajriba tanlang' />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='3'>3 yil</SelectItem>
                            <SelectItem value='5'>5 yil</SelectItem>
                            <SelectItem value='10'>10 yil</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='flex flex-col gap-3 py-2'>
                <Label htmlFor='select-sum'>
                  Konsultatsiya Narxi (1daqiqa/UZS)
                </Label>
                <div className='flex gap-3'>
                  <FormField
                    control={form.control}
                    name='priceFrom'
                    render={({ field }) => (
                      <FormItem className='w-1/2'>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}>
                          <FormControl>
                            <SelectTrigger className='w-full py-5 rounded-sm bg-input '>
                              <SelectValue placeholder='0.00 UZS' />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value='50,000'>50,000 UZS</SelectItem>
                              <SelectItem value='100,000'>
                                100,000 UZS
                              </SelectItem>
                              <SelectItem value='150,000'>
                                150,000 UZS
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='priceTo'
                    render={({ field }) => (
                      <FormItem className='w-1/2'>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}>
                          <FormControl>
                            <SelectTrigger className='w-full py-5 rounded-sm bg-input '>
                              <SelectValue placeholder='0.00 UZS' />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value='500,000'>
                                500,000 UZS
                              </SelectItem>
                              <SelectItem value='1,000,000'>
                                1,000,000 UZS
                              </SelectItem>
                              <SelectItem value='1,500,000'>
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
              <div className='grid gap-3 p-2'>
                <Label htmlFor='radio'>Konsultatsiya turi</Label>
                <FormField
                  control={form.control}
                  name='consultation'
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          id='radio'>
                          <div className='flex items-center gap-3'>
                            <RadioGroupItem value='offline' id='r1' />
                            <Label htmlFor='r1'>Offline</Label>
                          </div>
                          <div className='flex items-center gap-3'>
                            <RadioGroupItem value='online' id='r2' />
                            <Label htmlFor='r2'>Online</Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='grid gap-2'>
                <Label htmlFor='sheet-demo-username'>Doctor reytingi</Label>
                <FormField
                  control={form.control}
                  name='rating'
                  render={({ field }) => (
                    <FormItem className=''>
                      <FormControl>
                        <Rating
                          value={field.value ?? 0}
                          onValueChange={field.onChange}
                          Icon={
                            <Star className='px-0.5 w-[30px] h-[30px] text-primary' />
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </Form>
          <SheetFooter>
            <Button
              onClick={onClear}
              className='w-full text-primary bg-primary/20 hover:bg-primary/30'>
              Barchasini tozalash
            </Button>
            <Button
              onClick={form.handleSubmit(onApply)}
              className='w-full  text-white bg-primary '>
              Qo'llash
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
