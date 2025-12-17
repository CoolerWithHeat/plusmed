import { useState } from "react";
import { SymptomsService } from "@/services/symptoms";

// Тип для буквы алфавита
interface Letter {
  label: string;
  slug: string;
}

const AlphabetList = () => {
  const [, setSelectedLetter] = useState<string | null>(null);
  const { data: alphabet, isLoading } = new SymptomsService().useFetchAlphabetList();

  if (isLoading) return <p>Загрузка алфавита...</p>;

  return (
    <div className=" flex justify-center items-center  ">

      <ul className=" flex gap-6 bg-gray-200 p-2 px-4 rounded-xl font-semibold text-lg">
        {alphabet?.map((letterObj: Letter) => (
          <li  key={letterObj.slug}  onClick={() => setSelectedLetter(letterObj.label)} >
            {letterObj.label}
          </li>
        ))}
      </ul>

    </div>
  );
};

export default AlphabetList;
