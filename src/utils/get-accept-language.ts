export const getAcceptLangHeader = () => {
	if (typeof window === 'undefined') return 'en-US';

    const language = localStorage.getItem('language');
	if (language) return language;

	return 'en-US';
};

