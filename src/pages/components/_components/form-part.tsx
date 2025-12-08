import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Textarea,
} from "@/components/ui";
import Calendar from "@/components/ui/calendar";
import {
  ChevronDownIcon,
  Dot,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
} from "lucide-react";
import { z } from "zod";
import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useState,
  type ChangeEventHandler,
  type InputHTMLAttributes,
} from "react";
import { useForm, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Showcase } from "./showcase";

const schema = z.object({
  email: z.string().email("Invalid email address"),
});

type schemaType = z.infer<typeof schema>;

type InputWithFormProps<K> = {
  name: keyof K & string;
  title?: string;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function InputWithForm<K>({
  title,
  name,
  className,
  ...props
}: InputWithFormProps<K>) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {title && <FormLabel htmlFor={`${name}-${title}`}>{title}</FormLabel>}
          <FormControl>
            <Input
              id={`${name}-${title}`}
              {...field}
              {...props}
              className={cn(
                "aria-invalid:border-destructive aria-invalid:ring-destructive",
                className
              )}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & {
    thumbClassName?: string;
  }
>(({ className, thumbClassName, ...props }, ref) => (
  <SwitchPrimitive.Root
    className={cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
        thumbClassName
      )}
    />
  </SwitchPrimitive.Root>
));
Switch.displayName = SwitchPrimitive.Root.displayName;

// ------------------------------ Form Part ------------------------------
const FormPart = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [checked, setChecked] = useState<boolean>();
  const [message, setMessage] = useState<string>();
  const date = new Date();
  const [open, setOpen] = React.useState(false);

  const handleChange: ChangeEventHandler<HTMLTextAreaElement> = (e) => {
    setMessage(e.target.value);
  };

  const form = useForm<schemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "hello@example.com",
    },
    mode: "onBlur",
  });

  const onSubmit = (data: schemaType) => {
    console.log(data);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full h-1000 pb-100">
      <h1 className="text-5xl font-bold text-center">All Form components</h1>
      <div className="w-full h-full px-10 py-14 flex flex-col gap-10">
        <h2 className="text-4xl font-bold text-center">Input</h2>
        {/* ------------------------------ Input ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <Input type="email" placeholder="Email" className="max-w-xs" />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Input
              type="email"
              placeholder="Email"
              className="max-w-xs focus-visible:ring-[3px] focus-visible:ring-blue-500/20 focus-visible:border-blue-500"
            />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Input
              type="email"
              placeholder="Email"
              className="bg-secondary border-none shadow-none max-w-xs"
            />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Input
              type="email"
              placeholder="Email"
              disabled
              className="max-w-xs"
            />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                className="mt-0.5"
              />
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs flex items-center gap-2">
              <Input type="email" placeholder="Email" />
              <Button className="shadow">Subscribe</Button>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs space-y-2">
              <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2">
                <MailIcon className="h-5 w-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email"
                  className="border-0 focus-visible:ring-0 shadow-none"
                />
              </div>
              <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring px-2">
                <LockIcon className="h-5 w-5 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="border-0 focus-visible:ring-0 shadow-none"
                />
                <button type="button" onClick={togglePasswordVisibility}>
                  {showPassword ? (
                    <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
              </div>
              <Button className="w-full">Log In</Button>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="email-address">Email Address</Label>
              <Input id="email-address" type="email" placeholder="Email" />
              <p className="text-[0.8rem] text-muted-foreground">
                We&apos;ll never share your email with anyone else.
              </p>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="email-address" className="text-destructive">
                Email Address
              </Label>
              <Input
                id="email-address"
                type="email"
                placeholder="Email"
                className="border-destructive focus-visible:ring-destructive"
              />
              <p className="text-[0.8rem] text-destructive">
                This email is invalid.
              </p>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <InputWithForm<schemaType>
                  name="email"
                  title="Email"
                  placeholder="Enter your email"
                />
                <Button type="submit">Submit</Button>
              </form>
            </Form>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full max-w-xs">
              <Label htmlFor="picture">Profile Picture</Label>
              <Input id="picture" type="file" className="mt-1 file:pt-0.5" />
            </div>
          </Showcase>
        </div>
        <h2 className="text-4xl font-bold text-center">Input</h2>
        {/* ------------------------------ Input ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup className="space-x-2">
                <InputOTPSlot index={0} className="rounded-md border-l" />
                <InputOTPSlot index={1} className="rounded-md border-l" />
                <InputOTPSlot index={2} className="rounded-md border-l" />
                <InputOTPSlot index={3} className="rounded-md border-l" />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup className="space-x-1">
                <InputOTPSlot index={0} className="rounded-md border-l" />
                <InputOTPSlot index={1} className="rounded-md border-l" />
                <InputOTPSlot index={2} className="rounded-md border-l" />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup className="space-x-1">
                <InputOTPSlot index={3} className="rounded-md border-l" />
                <InputOTPSlot index={4} className="rounded-md border-l" />
                <InputOTPSlot index={5} className="rounded-md border-l" />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup className="space-x-2">
                <InputOTPSlot
                  index={0}
                  className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
                />
                <InputOTPSlot
                  index={1}
                  className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
                />
                <InputOTPSlot
                  index={2}
                  className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
                />
                <InputOTPSlot
                  index={3}
                  className="bg-secondary rounded-md border-l border-accent shadow-none font-semibold"
                />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <div className="text-muted-foreground">
                <Dot />
              </div>
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <InputOTP maxLength={6}>
              <InputOTPGroup className="space-x-2">
                <InputOTPSlot
                  index={0}
                  className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
                />
                <InputOTPSlot
                  index={1}
                  className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
                />
                <InputOTPSlot
                  index={2}
                  className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
                />
                <InputOTPSlot
                  index={3}
                  className="rounded-md border-l border-accent/90 shadow-inner dark:shadow-primary/10"
                />
              </InputOTPGroup>
            </InputOTP>
          </Showcase>
        </div>
        <h2 className="text-4xl font-bold text-center">Text Area</h2>
        {/* ------------------------------ Text Area ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <Textarea placeholder="Type your message here." />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Textarea
              placeholder="Type your message here."
              className="bg-muted shadow-none"
            />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Textarea placeholder="Type your message here." disabled />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Type your message here." />
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Textarea placeholder="Type your message here." rows={8} />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="w-full flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Type your message here." />
              <p className="text-sm text-muted-foreground">
                Your message will be copied to the support team.
              </p>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Textarea
              value={message}
              onChange={handleChange}
              placeholder="Type your message here."
            />
          </Showcase>
        </div>
        <h2 className="text-4xl font-bold text-center">Switch</h2>
        {/* ------------------------------ Switch ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <Switch />
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="flex items-center gap-3">
              <Switch id="enable-feature" />
              <Label htmlFor="enable-feature">Enable Feature</Label>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="flex items-center gap-3">
              <Switch id="enable-feature-disabled" disabled />
              <Label htmlFor="enable-feature-disabled">Enable Feature</Label>
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="flex items-center gap-3">
              <Switch defaultChecked />
              <Switch
                defaultChecked
                className="data-[state=checked]:bg-green-500"
              />
              <Switch
                defaultChecked
                className="data-[state=checked]:bg-indigo-500"
              />
              <Switch
                defaultChecked
                className="data-[state=checked]:bg-rose-500"
              />
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <div className="flex items-center gap-3">
              <Switch defaultChecked />
              <Switch
                defaultChecked
                className="h-6 w-10"
                thumbClassName="h-5 w-5"
              />
              <Switch
                defaultChecked
                className="h-7 w-12"
                thumbClassName="h-6 w-6 data-[state=checked]:translate-x-5"
              />
              <Switch
                defaultChecked
                className="h-8 w-14"
                thumbClassName="h-7 w-7 data-[state=checked]:translate-x-6"
              />
            </div>
          </Showcase>
          <Showcase title="Buttons – With Full Width">
            <Switch checked={checked} onCheckedChange={setChecked} />
          </Showcase>
        </div>
        <h2 className="text-4xl font-bold text-center">Calendar</h2>
        {/* ------------------------------ Calendar ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <Calendar />
          </Showcase>
        </div>
        <h2 className="text-4xl font-bold text-center">Date Picker</h2>
        {/* ------------------------------ Date Picker ------------------------------ */}
        <div className="h-full flex flex-wrap gap-10 justify-center">
          <Showcase title="Buttons – With Full Width">
            <div className="flex flex-col gap-3">
              <Label htmlFor="date" className="px-1">
                Date of birth
              </Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild className="">
                  <Button
                    variant="outline"
                    id="date"
                    className="w-48 justify-between font-normal"
                  >
                    {date ? date.toLocaleDateString() : "Select date"}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-full overflow-hidden p-0"
                  align="start"
                >
                  <Calendar />
                </PopoverContent>
              </Popover>
            </div>
          </Showcase>
          {/* <Showcase title="Buttons – With Full Width">
                        dwqwdqwdqwdq
                    </Showcase> */}
        </div>
      </div>
    </div>
  );
};

export default FormPart;
