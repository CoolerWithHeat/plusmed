/** @format */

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
import { SlidersHorizontal, Star } from "lucide-react";
import { useForm } from "react-hook-form";

export function RefinerDrawer() {
  const form = useForm({
    defaultValues: {
      rating: 0,
    },
  });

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
          <div className='grid flex-1 auto-rows-min gap-3 px-4'>
            <div className='grid gap-3'>
              <Label htmlFor='select-area'>Hududni tanlang</Label>
              <Select>
                <SelectTrigger
                  className='w-full py-5 rounded-sm bg-input '
                  id='select-area'>
                  <SelectValue placeholder='Barchasi' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value='value-1'>
                      Mirzo Ulug'bek tumani
                    </SelectItem>
                    <SelectItem value='value-2'>Uchtepa tumani</SelectItem>
                    <SelectItem value='value-3'>Chilonzor tumani</SelectItem>
                    <SelectItem value='value-4'>Sergeli tumani</SelectItem>
                    <SelectItem value='value-5'>Mirobod tumani</SelectItem>
                    <SelectItem value='value-6'>Shayxontoxur tumani</SelectItem>
                    <SelectItem value='value-7'>Yunusobod tumani</SelectItem>
                    <SelectItem value='value-8'>Yakkasaroy tumani</SelectItem>
                    <SelectItem value='value-9'>Olmazor tumani</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className='grid gap-3'>
              <Label htmlFor='select-profession'>
                Mutaxasislik turini tanlang
              </Label>
              <Select>
                <SelectTrigger
                  className='w-full py-5 rounded-sm bg-input '
                  id='select-profession'>
                  <SelectValue placeholder='Barchasi' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value='value-1'>Jarroh</SelectItem>
                    <SelectItem value='value-2'>Kardiolog</SelectItem>
                    <SelectItem value='value-3'>Terapevt</SelectItem>
                    <SelectItem value='value-4'>Urolog</SelectItem>
                    <SelectItem value='value-5'>Pediatr</SelectItem>
                    <SelectItem value='value-6'>Ginekolog</SelectItem>
                    <SelectItem value='value-7'>Endokrinolog</SelectItem>
                    <SelectItem value='value-8'>Ankoginekolog</SelectItem>
                    <SelectItem value='value-9'>Dermatolog</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className='grid gap-3'>
              <Label htmlFor='select-experience'>Tajriba</Label>
              <Select>
                <SelectTrigger
                  className='w-full py-5 rounded-sm bg-input '
                  id='select-experience'>
                  <SelectValue placeholder='Barchasi' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value='value-1'>3 yil</SelectItem>
                    <SelectItem value='value-2'>5 yil</SelectItem>
                    <SelectItem value='value-3'>10 yil</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className='flex flex-col gap-3 py-2'>
              <Label htmlFor='select-sum'>
                Konsultatsiya Narxi (1daqiqa/UZS)
              </Label>
              <div className='flex gap-3'>
                <Select>
                  <SelectTrigger
                    className='w-1/2 py-5 rounded-sm bg-input '
                    id='select-sum'>
                    <SelectValue placeholder='0.00 UZS' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value='value-1'>0.00 UZS</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger
                    className='w-1/2 py-5 rounded-sm bg-input '
                    id='select-sum'>
                    <SelectValue placeholder='0.00 UZS' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value='value-1'>0.00 UZS</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className='grid gap-3 p-2'>
              <Label htmlFor='radio'>Konsultatsiya turi</Label>
              <RadioGroup defaultValue='ofline' id='radio'>
                <div className='flex items-center gap-3'>
                  <RadioGroupItem value='ofline' id='r1' />
                  <Label htmlFor='r1'>Offline</Label>
                </div>
                <div className='flex items-center gap-3'>
                  <RadioGroupItem value='online' id='r2' />
                  <Label htmlFor='r2'>Online</Label>
                </div>
              </RadioGroup>
            </div>
            <div className='grid gap-2'>
              <Label htmlFor='sheet-demo-username'>Doctor reytingi</Label>
              <Form {...form}>
                <form
                  id='ratingStar'
                  className='flex justify-center  items-center flex-col w-fit h-fit rounded-[8px] '
                  onSubmit={form.handleSubmit((data) =>
                    console.log(JSON.stringify(data))
                  )}>
                  <FormField
                    control={form.control}
                    name='rating'
                    render={({ field }) => (
                      <FormItem className=''>
                        <FormControl>
                          <Rating
                            value={field.value}
                            onValueChange={field.onChange}
                            Icon={
                              <Star className='px-0.5 w-[40px] h-[40px] text-primary' />
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </div>
          </div>
          <SheetFooter>
            <Button className='w-full text-primary bg-primary/20 hover:bg-primary/30'>
              Barchasini tozalash
            </Button>
            <Button
              type='submit'
              form='ratingStar'
              className='w-full  text-white bg-primary '>
              Qo'llash
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
