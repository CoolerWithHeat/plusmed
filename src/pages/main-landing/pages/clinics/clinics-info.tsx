import { clinkaData } from "@/mock-data/index";

export default function ClinicsInfo() {

  const pharmacies = clinkaData[0].pageProps.pharmacies.content;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
      {pharmacies.map((clinic) => (
        <div
          key={clinic.id}
          className="w-full border border-[#000D241A] h-full rounded-lg p-3 space-y-2"
        >
          <h2 className="font-montserrat font-semibold text-base">{clinic.name}</h2>
          <div className="border-t border-[#000D241A] w-full"></div>

          <div className="flex flex-row space-x-4">
            <p className="text-sm text-[#000D2480]">Адрес:</p>
            <p className="text-sm">{clinic.address}</p>
          </div>

          {clinic.phone && (
            <div className="flex flex-row space-x-4">
              <p className="text-sm text-[#000D2480]">Телефон:</p>
              <p className="text-sm">{clinic.phone}</p>
            </div>
          )}

          {clinic.mode && (
            <div className="flex flex-row space-x-4">
              <p className="text-sm text-[#000D2480]">Режим работы:</p>
              <p className="text-sm">{clinic.mode}</p>
            </div>
          )}

          {clinic.landmark && (
            <div className="flex flex-row space-x-4">
              <p className="text-sm text-[#000D2480]">Ориентир:</p>
              <p className="text-sm">{clinic.landmark}</p>
            </div>
          )}

          {clinic.url && (
            <div>
              <a
                href={clinic.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline"
              >
                Перейти на сайт
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
