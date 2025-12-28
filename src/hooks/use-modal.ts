import { useEffect, useState } from "react";

export const useModal = ({ modalType }: { modalType: string }) => {
	const [type, setType] = useState<string | null>(null);

	useEffect(() => {
		setType(modalType);
	}, [modalType]);

	return {
		type,
	};
};
