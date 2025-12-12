import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Showcase } from "../card-overview";
export const DatePickerShowcases = () => {
	const [selectedDate, setSelectedDate] = useState<Date | undefined>();

	return (
		<div className="grid grid-cols-1 gap-6 md:gap-8 lg:gap-10 justify-items-center">
			<Showcase title="Date Picker" size="lg">
				<DatePicker
					selected={selectedDate}
					onSelect={(selected) => setSelectedDate(selected)}
				/>
			</Showcase>
		</div>
	);
};


const CalendarShowcases = () => {
	return (
		<div className="grid grid-cols-1 gap-6 md:gap-8 lg:gap-10 justify-items-center">
			<Showcase title="Calendar" size="lg">
				<Calendar className="scale-90 md:scale-100" />
			</Showcase>
		</div>
	);
};

export default CalendarShowcases;
