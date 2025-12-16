/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, MailIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useState } from "react";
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
import { GroupTimePicker } from "./time-picker";
import { companySchema, type ICompanySchema } from "../schema";
import ImageDropzone from "./upload-logo";
import FileDropzone from "./upload-certificates";
import { mapConfig } from "@/config/map-config";
import CommonMap from "@/components/common/maps/common-map";
import { CompanyRegistrationAPI } from "@/services/register-company";

const CompanyRegister = () => {
  const { t } = useTranslation();
  const [selectedLocation, setSelectedLocation] = useState<
    [number, number] | null
  >(null);
  const [openingTime, setOpeningTime] = useState<string | undefined>(undefined);
  const [closingTime, setClosingTime] = useState<string | undefined>(undefined);

  const companyApi = new CompanyRegistrationAPI();
  const { mutate, isPending, isError, error } =
    companyApi.useSendCompanyRequest();

  const onSelectLocation = (location: [number, number]) => {
    setSelectedLocation(location);
    console.log("Selected location:", location);
  };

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

    // Validate business hours
    if (openingTime && closingTime) {
      const opening = new Date(`2000-01-01T${openingTime}:00`);
      const closing = new Date(`2000-01-01T${closingTime}:00`);

      if (opening >= closing) {
        alert("Opening time must be before closing time!");
        return;
      }
    }

    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const value = data[key as keyof ICompanySchema];
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    if (selectedLocation) {
      formData.append("latitude", selectedLocation[0].toString());
      formData.append("longitude", selectedLocation[1].toString());
    }

    // Add business hours to formData
    if (openingTime) {
      formData.append("openingTime", openingTime);
    }
    if (closingTime) {
      formData.append("closingTime", closingTime);
    }

    mutate(formData as any, {
      onSuccess: () => {
        alert("Company profile created successfully!");
        form.reset();
        setSelectedLocation(null);
        setOpeningTime(undefined);
        setClosingTime(undefined);
      },
      onError: (error) => {
        console.error("Error creating company profile:", error);
        alert("Failed to create company profile. Please try again.");
      },
    });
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

          {isError && (
            <div
              className='p-4 text-sm text-red-800 rounded-lg bg-red-50'
              role='alert'>
              Error: {error?.message || "Failed to submit form"}
            </div>
          )}

          <FormField
            control={form.control}
            name='companyType'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Select company type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full !bg-white'>
                      <SelectValue
                        placeholder='Select company type'
                        className='!bg-white'
                      />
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
                  <Input
                    className='bg-white'
                    id='company-name'
                    type='text'
                    {...field}
                  />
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
                  <Input
                    id='heading'
                    className='bg-white'
                    type='text'
                    {...field}
                  />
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
                <FormControl className='bg-white'>
                  <InputGroup>
                    <InputGroupInput
                      placeholder='example.com'
                      className='!pl-1 '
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
                <FormControl className='bg-white'>
                  <Input id='office-address' type='text' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='border text-center text-sm text-gray-500 h-400 rounded-md'>
            <CommonMap
              key='company-register-map'
              width='100%'
              height='100%'
              center={[41.311864, 69.241265]}
              placeMark={mapConfig.officeCoordinates}
              isSelectable={true}
              setLocation={onSelectLocation}
            />
          </div>

          <div className='space-y-4 pt-2'>
            <h3 className='text-lg font-semibold'>Business Hours</h3>

            <div className='flex flex-row justify-start gap-4'>
              <div>
                <label className='block text-sm font-medium mb-2'>From</label>
                <div className='border rounded-md p-2 bg-white w-max px-4'>
                  <div className='flex flex-row items-center gap-2 scale-110 origin-left w-max'>
                    <Clock size={15} />
                    <GroupTimePicker
                      id='opening-time'
                      date={openingTime}
                      setDate={setOpeningTime}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium mb-2'>To</label>
                <div className='flex flex-row items-center gap-2 border rounded-md p-2 bg-white w-max px-4'>
                  <Clock size={15} />
                  <GroupTimePicker
                    id='closing-time'
                    date={closingTime}
                    setDate={setClosingTime}
                  />
                </div>
              </div>
            </div>
          </div>

          <FormField
            control={form.control}
            name='phoneNumber'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor='phone-number'>Phone Number</FormLabel>
                <FormControl className='bg-white'>
                  <PhoneInput
                    className='w-full '
                    variant={"outline"}
                    {...field}
                  />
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
                <FormControl className='bg-white'>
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
                  <FormControl className='bg-white'>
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
                  <FormControl className='bg-white'>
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
                  <FormControl className='bg-white'>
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
            <div className='flex-1 border p-4 rounded-md  bg-vibe-pure-pink  text-center text-sm font-montserrat font-bold text-gray-500'>
              <FileDropzone />
            </div>
            <div className='flex-1 border p-4 rounded-md font-montserrat font-bold bg-vibe-pure-pink  text-center text-sm text-gray-500'>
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
                    className='!bg-white !min-h-14 resize-none '
                    id='description'
                    placeholder='Provide a brief description of your company, products, and services.'
                    rows={6}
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
              <FormItem className='pt-2'>
                <div className='flex items-center justify-center space-x-2'>
                  <FormControl>
                    <Checkbox
                      id='terms'
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>

                  <FormLabel
                    htmlFor='terms'
                    className='text-md font-medium leading-none !mt-0'>
                    I agree with{" "}
                    <Link
                      to='/terms-of-use/patient-public-offer'
                      className='text-blue-500'>
                      processing of personal data
                    </Link>
                  </FormLabel>
                </div>

                <FormMessage className='flex justify-center' />
              </FormItem>
            )}
          />

          <div className='pt-4 flex justify-center'>
            <Button type='submit' className='w-auto' disabled={isPending}>
              {isPending ? "Creating..." : "Create Company Profile"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CompanyRegister;
