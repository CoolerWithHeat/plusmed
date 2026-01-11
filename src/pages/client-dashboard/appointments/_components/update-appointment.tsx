import type { IPatient } from "../../../../types/_authenticated/patient";

interface Props {
  onSuccess: () => void;
  appointment: IPatient | null;
  open: boolean;
  onClose: () => void;
}

export default function UpdateAppointmentModal({}: Props) {
  return <div>UpdateAppointmentModal</div>;
}
