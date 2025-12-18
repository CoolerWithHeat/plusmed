import { SymptomsService } from "@/services/symptoms";

interface Letter {
  label: string;
  slug: string;
}

const AlphabetList = ({selectedSymbol, setSelectedSymbol}: {selectedSymbol: string, setSelectedSymbol: (value: string) => void}) => {
  const { data: alphabet, isLoading } = new SymptomsService().useFetchAlphabetList();

  if (isLoading) return <p>Загрузка алфавита...</p>;

  return (
    <div className=" flex justify-center items-center  ">
      <ul className=" flex gap-6 bg-[#f2f6fb] p-2 px-4 rounded-xl font-semibold text-lg text-[#43799b]">
        {alphabet?.map((letterObj: Letter) => (
          <button type="button" key={letterObj.slug}  onClick={() => setSelectedSymbol(letterObj.label)} className={selectedSymbol === letterObj.label ? "text-primary " : ""}>
            {letterObj.label}
          </button>
        ))}
      </ul>
    </div>
  );
};

export default AlphabetList;
