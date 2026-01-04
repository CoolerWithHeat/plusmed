import { Star } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Rating,
} from "@/components";

export const UsageWithForm = () => {
  const { t } = useTranslation();
  const form = useForm({
    defaultValues: {
      rating: 0,
    },
  });

  return (
    <Form {...form}>
      <form
        className="flex justify-center p-[28px] items-center flex-col w-fit h-fit rounded-[8px] m-12 bg-[rgba(238,238,238,0.5)]"
        onSubmit={form.handleSubmit((data) =>
          console.log(JSON.stringify(data))
        )}
      >
        <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem className="">
              <FormControl>
                <Rating
                  value={field.value}
                  onValueChange={field.onChange}
                  Icon={<Star className="px-0.5 w-10 h-10 text-primary" />}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-52 h-10 rounded-md mt-2 leading-6">
          {t("navigationLinks.submit-feedback")}
        </Button>
      </form>
    </Form>
  );
};
