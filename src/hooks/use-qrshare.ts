import { useState } from "react";

export const useQrShare = () => {
	const [shareUserInfo, setShareUserInfo] = useState<boolean>(false);

	return { shareUserInfo, setShareUserInfo };
};
