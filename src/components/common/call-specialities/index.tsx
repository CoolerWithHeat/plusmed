import type { Dispatch, SetStateAction } from "react";
import type { Doctor } from "../../../types/doctor";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog";

interface Props {
	readonly specialties: Partial<Doctor>;
	readonly dialogValues: {
		open: boolean;
		setOpen: Dispatch<SetStateAction<boolean>>;
	};
}

export default function CallSpecialties({ specialties, dialogValues }: Props) {
	return (
		<Dialog onOpenChange={dialogValues.setOpen} open={dialogValues.open}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{specialties?.fullName}</DialogTitle>
				</DialogHeader>
			</DialogContent>
		</Dialog>
	);
}
