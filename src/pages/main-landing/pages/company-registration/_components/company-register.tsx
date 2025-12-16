/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { MailIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Button,
  Checkbox,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { PhoneInput } from "@/components/ui/phone-input";
import { companySchema, type ICompanySchema } from "../schema";
import ImageDropzone from "./upload-logo";
import FileDropzone from "./upload-sertificates";

const CompanyRegister = () => {
  const { t } = useTranslation();

  const form = useForm<ICompanySchema>({
    resolver: zodResolver(companySchema(t)),
    mode: "onChange",
    defaultValues: {
      companyType: undefined,
      companyName: "",
      heading: "",
      website: "",
      officeAddress: "",
      phoneNumber: "",
      email: "",
      inn: "",
      ogrn: "",
      legalName: "",
      description: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: ICompanySchema) => {
    console.log("Form submitted successfully:", data);
    alert("Company profile created successfully!");
    form.reset();
  };

  console.log(form.formState.errors);

  return (
    <div className='flex justify-center py-10'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='flex flex-col w-full max-w-lg space-y-8'>
          <div className='flex justify-center text-2xl font-semibold font-montserrat'>
            <h1>Company registration</h1>
          </div>

          <FormField
            control={form.control}
            name='companyType'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Select company type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Select company type' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select company type</SelectLabel>
                      <SelectItem value='clinics'>Clinics</SelectItem>
                      <SelectItem value='pharmacies'>Pharmacies</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='companyName'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='company-name'>Company Name</FormLabel>
                <FormControl>
                  <Input id='company-name' type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='heading'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='heading'>Heading/Slogan</FormLabel>
                <FormControl>
                  <Input id='heading' type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='website'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website address</FormLabel>
                <FormControl>
                  <InputGroup>
                    <InputGroupInput
                      placeholder='example.com'
                      className='!pl-1'
                      value={
                        field.value ? field.value.replace("https://", "") : ""
                      }
                      onChange={(e) => {
                        const value = e.target.value.trim();
                        const url = value ? `https://${value}` : "";
                        field.onChange(url);
                      }}
                    />
                    <InputGroupAddon>
                      <InputGroupText>https://</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='officeAddress'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='office-address'>Office Address</FormLabel>
                <FormControl>
                  <Input id='office-address' type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='border p-4 text-center text-sm text-gray-500 rounded-md'>
            Map component goes here ! (e.g., Google Maps embed)
          </div>

          <FormField
            control={form.control}
            name='phoneNumber'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='phone-number'>Phone Number</FormLabel>
                <FormControl>
                  <PhoneInput className='w-full' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='email'>Enter your email</FormLabel>
                <FormControl>
                  <InputGroup>
                    <InputGroupInput
                      type='email'
                      autoComplete='off'
                      placeholder='Enter your email'
                      {...field}
                    />
                    <InputGroupAddon>
                      <MailIcon />
                    </InputGroupAddon>
                  </InputGroup>
                </FormControl>
                <FormDescription>
                  Email will be used for account notifications and
                  communications.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='space-y-4 pt-2'>
            <h3 className='text-lg font-semibold'>Legal Information</h3>

            <FormField
              control={form.control}
              name='inn'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor='inn'>ИНН (Tax ID)</FormLabel>
                  <FormControl>
                    <Input
                      id='inn'
                      type='text'
                      inputMode='numeric'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='ogrn'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor='ogrn'>
                    ОГРН (Registration Number)
                  </FormLabel>
                  <FormControl>
                    <Input id='ogrn' type='text' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='legalName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor='legal-name'>Legal Name</FormLabel>
                  <FormControl>
                    <Input
                      id='legal-name'
                      type='text'
                      placeholder='e.g., ООО "Company Name"'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className='flex flex-col sm:flex-row gap-4 pt-2'>
            <div className='flex-1 border p-4 rounded-md text-center text-sm text-gray-500'>
              <FileDropzone />
            </div>
            <div className='flex-1 border p-4 rounded-md text-center text-sm text-gray-500'>
              <ImageDropzone />
            </div>
          </div>

          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='description'>Description</FormLabel>
                <FormControl>
                  <Textarea
                    id='description'
                    placeholder='Provide a brief description of your company, products, and services.'
                    rows={8}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='acceptTerms'
            render={({ field }) => (
              <FormItem className='flex items-center justify-center space-x-2 pt-2'>
                <FormControl>
                  <Checkbox
                    id='terms'
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel
                  htmlFor='terms'
                  className='text-md text-blue-500 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-100 !mt-0'>
                  <Link to={"/terms-of-use/patient-public-offer"}>
                    Accept terms and conditions
                  </Link>
                </FormLabel>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='pt-4 flex justify-center'>
            <Button
              type='submit'
              className='w-auto'
              disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting
                ? "Creating..."
                : "Create Company Profile"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CompanyRegister;
