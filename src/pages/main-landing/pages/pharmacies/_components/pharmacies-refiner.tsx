import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";

export default function PharmaciesRefiner() {
  const { addQueryParams, queryParams } = useQueryParamUtils();

  return (
    <div className="flex flex-col md:flex-row justify-between w-full">
      <Select
        defaultValue={queryParams.district}
        onValueChange={(selected) => addQueryParams({ district: selected })}
      >
        <SelectTrigger className="w-72 !bg-background rounded-lg">
          <SelectValue placeholder="Hududni tanlang" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Hududlar</SelectLabel>
            <SelectItem value="apple">Toshkent</SelectItem>
            <SelectItem value="banana">Buhoro</SelectItem>
            <SelectItem value="blueberry">Xiva</SelectItem>
            <SelectItem value="grapes">Samarkand</SelectItem>
            <SelectItem value="pineapple">Toshkend viloyati</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
