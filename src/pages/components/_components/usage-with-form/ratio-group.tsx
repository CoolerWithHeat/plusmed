/** @format */

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const options = [
  { id: "alo", label: "A'lo", votes: 15 },
  { id: "yaxshi", label: "Yaxshi", votes: 5 },
  { id: "orta", label: "O'rta", votes: 0 },
  { id: "qoniqarsiz", label: "Qoniqarsiz", votes: 0 },
  { id: "yomon", label: "Yomon", votes: 0 },
];

const formSchema = z.object({
  rating: z
    .enum(["alo", "yaxshi", "orta", "qoniqarsiz", "yomon"])
    .refine(Boolean, {
      message: "Iltimos, baho tanlang",
    }),
});

type FormValues = z.infer<typeof formSchema>;

const totalVotes = options.reduce((acc, item) => acc + item.votes, 0);

function getPercent(votes: number) {
  if (!totalVotes) return 0;
  return Math.round((votes / totalVotes) * 100);
}

export default function SurveyRadio() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: undefined,
    },
  });

  function onSubmit(values: FormValues) {
    console.log("Selected rating:", values.rating);
  }

  return (
    <div className='max-w-xl mx-auto mt-10 space-y-6'>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <FormField
            control={form.control}
            name='rating'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='text-lg font-semibold m-5 text-primary'>
                  Baholar bo’yicha filterlash
                </FormLabel>

                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className='space-y-5'>
                    {options.map((item) => {
                      const percent = getPercent(item.votes);
                      const selected = field.value === item.id;
                      console.log(selected);

                      return (
                        <FormItem key={item.id} className='space-y-2'>
                          <div className='flex items-center gap-3'>
                            <FormControl>
                              <RadioGroupItem
                                className='h-[24px] w-[24px] [&_svg]:h-3.5 [&_svg]:w-3.5 text-primary border-primary border-x-2 border-y-2'
                                value={item.id}
                              />
                            </FormControl>

                            <span className='w-28 text-sm font-medium'>
                              {item.label}
                            </span>

                            <div className='flex-1'>
                              <Progress
                                color='text-primary'
                                value={percent}
                                className={cn(
                                  "h-3",
                                  // selected && "border border-red-500",
                                  "bg-[rgba(233,13,51,0.1)] w-[320px] h-[18px] rounded-[16px] [&>div]:rounded-r-full"
                                )}
                              />
                            </div>

                            <span className='w-8 text-right text-sm'>
                              {item.votes}
                            </span>
                          </div>
                        </FormItem>
                      );
                    })}
                  </RadioGroup>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <Button type='submit' className='w-full'>
            Yuborish
          </Button>
        </form>
      </Form>
    </div>
  );
}
