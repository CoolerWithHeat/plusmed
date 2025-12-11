/** @format */

import { useForm } from "react-hook-form";
import { Star } from "lucide-react";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  // FormLabel,
  FormMessage,
  Rating,
} from "@/components";

export const UsageWithForm = () => {
  const form = useForm({
    defaultValues: {
      rating: 0,
    },
  });

  return (
    <Form {...form}>
      <form
        className='flex justify-center p-[28px] items-center flex-col w-fit h-fit rounded-[8px] m-12 bg-[rgba(238,238,238,0.5)]'
        onSubmit={form.handleSubmit((data) =>
          console.log(JSON.stringify(data))
        )}>
        <FormField
          control={form.control}
          name='rating'
          render={({ field }) => (
            <FormItem className=''>
              {/* <FormLabel>Rate this product</FormLabel> */}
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
        <Button
          type='submit'
          className='w-52 h-[40px] rounded-[8px] mt-2 leading-6'>
          Fikr bildirish
        </Button>
      </form>
    </Form>
  );
};
