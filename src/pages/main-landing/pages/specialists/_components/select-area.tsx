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

export const SelectArea = () => {
  return (
    <Select>
      <SelectTrigger className='w-auto'>
        <SelectValue placeholder='Hududni tanlang' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Hudud</SelectLabel>
          <SelectItem value='Toshkent'>Toshkent</SelectItem>
          <SelectItem value='Toshkent vil'>Toshkent vil</SelectItem>
          <SelectItem value='Andijon'>Andijon</SelectItem>
          <SelectItem value='Buhoro'>Buhoro</SelectItem>
          <SelectItem value="Farg'ona">Farg'ona</SelectItem>
          <SelectItem value='Jizzah'>Jizzah</SelectItem>
          <SelectItem value='Namangan'>Namangan</SelectItem>
          <SelectItem value='Navoiy'>Navoiy</SelectItem>
          <SelectItem value='Qashqadaryo'>Qashqadaryo</SelectItem>
          <SelectItem value='Samarqand'>Samarqand</SelectItem>
          <SelectItem value='Sirdaryo'>Sirdaryo</SelectItem>
          <SelectItem value='Surxondaryo'>Surxondaryo</SelectItem>
          <SelectItem value='Xorazm'>Xorazm</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
