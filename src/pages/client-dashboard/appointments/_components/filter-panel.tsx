import { AppointmentRefinerDrawer } from "./refiner";

export const AppointmentFilterPanel = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-end gap-2 w-full pr-1">
        <AppointmentRefinerDrawer isLoading={false} />
      </div>
    </div>
  );
};
