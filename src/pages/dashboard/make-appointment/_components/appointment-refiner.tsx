import { useEffect, useRef, useState } from "react";
import TabContent from "../page/page-select";
import { useTranslation } from "react-i18next";

export interface TabItem {
  label: string;
  value: string;
}

export const getTabs = (t: (key: string) => string): TabItem[] => [
    { label: t("dashboard.make-appointment.all"), value: "all" },
  { label: t("dashboard.make-appointment.new-requests"), value: "income" },
  { label: t("dashboard.make-appointment.upcoming"), value: "upcoming" },
  { label: t("dashboard.make-appointment.rejected"), value: "rejected" },
  { label: t("dashboard.make-appointment.cancelled"), value: "cancelled" },
  { label: t("dashboard.make-appointment.past"), value: "past" },

];


interface SelectProps {
  selected?: string;
  defaultSelected?: string;
  onSelected?: (tab: string) => void;
}

const AppointmentRefiner: React.FC<SelectProps> = ({ selected, defaultSelected, onSelected }) => {
  const { t } = useTranslation();
  const TABS = getTabs(t);
  const [active, setActive] = useState<string>(selected || defaultSelected || TABS[0].value);
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [style, setStyle] = useState({ width: 0, left: 0 });

  useEffect(() => {
    if (selected && selected !== active) {
      setActive(selected);
    }
  }, [selected]);

  useEffect(() => {
    const btn = btnRefs.current[active];
    if (btn) {
      setStyle({
        width: btn.offsetWidth,
        left: btn.offsetLeft,
      });
    }
  }, [active]);

  const handleSelect = (tabValue: string) => {
    setActive(tabValue);
    onSelected?.(tabValue);
  };

  return (
    <div className="space-y-4">
      <div ref={containerRef} className="relative flex gap-1 bg-gray-100 rounded-xl p-1 w-fit" >
        <div className="absolute top-1 h-[calc(100%-0.5rem)] bg-white rounded-lg transition-all duration-300" style={{ width: style.width, left: style.left }} />

        {TABS.map((tab) => (
          <button
            type="button"
            key={tab.value}
            ref={(el) => {
              btnRefs.current[tab.value] = el;
            }}
            onClick={() => handleSelect(tab.value)}
            className={`relative px-5 py-2 text-sm whitespace-nowrap ${
              active === tab.value ? "text-black" : "text-gray-500"
            }`}
          >
            {tab.label}
          </button>
        ))} 


      </div>

      <TabContent active={active} />
    </div>
  );
};

export default AppointmentRefiner;
