import incomeCallRingtone from "@/assets/ringtones/income-ringtone.mp3";

interface Props {
	isCalling: boolean;
}

export default function IncomeCall({ isCalling }: Props) {
	const callAudio = new Audio(incomeCallRingtone);
	return <div>IncomeCall</div>;
}
