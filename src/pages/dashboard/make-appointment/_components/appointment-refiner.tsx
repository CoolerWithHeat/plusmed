import type { TFunction } from "i18next";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export interface TabConfig {
  label: string;
  value: string;
}

export const getTabConfigs = (translate: TFunction): TabConfig[] => [
  { label: translate("dashboard.make-appointment.all"), value: "all" },
  { label: translate("dashboard.make-appointment.new-requests"), value: "newRequests" },
  { label: translate("dashboard.make-appointment.upcoming"), value: "upcoming" },
  { label: translate("dashboard.make-appointment.rejected"), value: "rejected" },
  { label: translate("dashboard.make-appointment.cancelled"), value: "cancelled" },
  { label: translate("dashboard.make-appointment.past"), value: "past" },
];

interface AppointmentRefinerProps {
  selectedTab?: string;
  defaultTab?: string;
  onTabChange?: (tabValue: string) => void;
}

const AppointmentRefiner: React.FC<AppointmentRefinerProps> = ({ 
  selectedTab, 
  defaultTab, 
  onTabChange 
}) => {
  const { t } = useTranslation();
  const tabConfigs = getTabConfigs(t);
  
  const [activeTab, setActiveTab] = useState<string>(
    selectedTab || defaultTab || tabConfigs[0].value
  );
  
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [activeTabIndicatorStyle, setActiveTabIndicatorStyle] = useState({ 
    width: 0, 
    left: 0 
  });

  useEffect(() => {
    if (selectedTab && selectedTab !== activeTab) {
      setActiveTab(selectedTab);
    }
  }, [selectedTab, activeTab]);

  useEffect(() => {
    const activeTabButton = tabButtonRefs.current[activeTab];
    if (activeTabButton) {
      setActiveTabIndicatorStyle({
        width: activeTabButton.offsetWidth,
        left: activeTabButton.offsetLeft,
      });
    }
  }, [activeTab]);

  const handleTabClick = (tabValue: string) => {
    setActiveTab(tabValue);
    onTabChange?.(tabValue);
  };

  return (
    <div className="space-y-4">
      <div 
        ref={tabsContainerRef} 
        className="relative flex gap-1 bg-gray-100 rounded-xl p-1 w-fit"
      >
        <div 
          className="absolute top-1 h-[calc(100%-0.5rem)] bg-white rounded-lg transition-all duration-300" 
          style={{ 
            width: activeTabIndicatorStyle.width, 
            left: activeTabIndicatorStyle.left 
          }} 
        />

        {tabConfigs.map((tab) => (
          <button
            type="button"
            key={tab.value}
            ref={(element) => {
              tabButtonRefs.current[tab.value] = element;
            }}
            onClick={() => handleTabClick(tab.value)}
            className={`
              relative px-5 py-2 text-sm whitespace-nowrap 
              ${activeTab === tab.value ? "text-black" : "text-gray-500"}
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AppointmentRefiner;