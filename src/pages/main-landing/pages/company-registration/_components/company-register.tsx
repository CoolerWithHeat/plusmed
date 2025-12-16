/** @format */

import {
  Button,
  Checkbox,
  Input,
  Label,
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
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { PhoneInput } from "@/components/ui/phone-input";

const CompanyRegister = () => {
  return (
    <div className='flex justify-center py-10'>
      <div className='flex flex-col w-full max-w-lg space-y-3'>
        <div className='flex justify-center text-2xl'>
          <h1>Company registration</h1>
        </div>
        <Label>Select company type</Label>
        <Select>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select company type' />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Select company type</SelectLabel>
              <SelectItem value='Clinics'>Clinics</SelectItem>
              <SelectItem value='Pharmacies'>Pharmacies</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Label htmlFor='company-name'>Company Name</Label>
        <Input id='company-name' type='text' />

        <Label htmlFor='heading'>Heading/Slogan</Label>
        <Input id='heading' type='text' />

        <Label>Website address</Label>
        <InputGroup>
          <InputGroupInput placeholder='example.com' className='!pl-1' />
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
        </InputGroup>

        <Label htmlFor='office-address'>Office Address</Label>
        <Input id='office-address' type='text' />

        <div className='border p-4 text-center text-sm text-gray-500 rounded-md'>
          Map component goes here ! (e.g., Google Maps embed)
        </div>

        <Label htmlFor='work-hours'>Work Hours</Label>
        <Input id='work-hours' type='text' placeholder='08:00-19:00' />

        <Label htmlFor='phone-number'>Phone Number</Label>
        <PhoneInput className='w-full' />

        <Label htmlFor='email'>Mail</Label>
        <Input id='email' type='email' placeholder='contact@company.com' />

        <div className='space-y-4 pt-2'>
          <h3 className='text-lg font-semibold'>Legal Information</h3>

          <Label htmlFor='inn'>ИНН (Tax ID)</Label>
          <Input id='inn' type='text' inputMode='numeric' />

          <Label htmlFor='ogrn'>ОГРН (Registration Number)</Label>
          <Input id='ogrn' type='text' />

          <Label htmlFor='legal-name'>Legal Name</Label>
          <Input
            id='legal-name'
            type='text'
            placeholder='e.g., ООО "Company Name"'
          />
        </div>

        <div className='flex flex-col sm:flex-row gap-4 pt-2'>
          <div className='flex-1 border p-4 rounded-md text-center text-sm text-gray-500'>
            Upload Certificates goes here
          </div>
          <div className='flex-1 border p-4 rounded-md text-center text-sm text-gray-500'>
            Upload Logo goes here
          </div>
        </div>

        <Label htmlFor='description'>Description</Label>
        <Textarea
          id='description'
          placeholder='Provide a brief description of your company, products, and services.'
          rows={8}
        />

        <div className='flex items-center space-x-2  pt-2'>
          <Checkbox id='terms' />
          <label
            htmlFor='terms'
            className='text-md font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-100'>
            Accept terms and conditions
          </label>
        </div>

        <div className='pt-4 flex justify-center'>
          <Button className='w-auto h-12'>Create Company Profile</Button>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegister;
