/** @format */

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components";

export const SelectProfession = () => {
  return (
    <Select>
      <SelectTrigger className='min-w-52 '>
        <SelectValue
          className='min-w-52'
          placeholder='Mutaxasislik turini tanlang'
        />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Mutaxasislik</SelectLabel>
          <SelectItem value='Nefrolog'>Nefrolog</SelectItem>
          <SelectItem value='Terapevt'>Terapevt</SelectItem>
          <SelectItem value='Urolog'>Urolog</SelectItem>
          <SelectItem value='Reabilitolog'>Reabilitolog</SelectItem>
          <SelectItem value='Psixolog'>Psixolog</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
