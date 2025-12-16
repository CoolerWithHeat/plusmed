export type ChatMessage = {
	id: number;
	text: string;
	sender: "user" | "other";
	timestamp: Date;
};

export type Chat = {
	id: number;
	name: string;
	lastMessage: string;
	unread: number;
	hasImage: boolean;
	messages: ChatMessage[];
};

export const initialChats: Chat[] = [
	{
		id: 1,
		name: "user2246531",
		lastMessage: "Что вас беспокоит?",
		unread: 2,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "salom",
				sender: "other",
				timestamp: new Date(Date.now() - 3600000),
			},
			{
				id: 2,
				text: "Что вас беспокоит?",
				sender: "user",
				timestamp: new Date(Date.now() - 1800000),
			},
		],
	},
	{
		id: 2,
		name: "azamatov dilovar",
		lastMessage: "Угри:Угри",
		unread: 1,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Salom, doktor",
				sender: "other",
				timestamp: new Date(Date.now() - 7200000),
			},
			{
				id: 2,
				text: "Угри:Угри",
				sender: "user",
				timestamp: new Date(Date.now() - 3600000),
			},
		],
	},
	{
		id: 3,
		name: "Mahliyo",
		lastMessage: "inn",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "inn",
				sender: "other",
				timestamp: new Date(Date.now() - 86400000),
			},
		],
	},
	{
		id: 4,
		name: "Abdug'ani Egilukov",
		lastMessage: "Hizmat pulimi",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Assalomu alaykum",
				sender: "other",
				timestamp: new Date(Date.now() - 172800000),
			},
			{
				id: 2,
				text: "Hizmat pulimi",
				sender: "other",
				timestamp: new Date(Date.now() - 172700000),
			},
		],
	},
	{
		id: 5,
		name: "doston",
		lastMessage: "Sizni nima bezovta qiladi?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "salom doktor",
				sender: "other",
				timestamp: new Date(Date.now() - 259200000),
			},
			{
				id: 2,
				text: "Sizni nima bezovta qiladi?",
				sender: "user",
				timestamp: new Date(Date.now() - 259100000),
			},
		],
	},
	{
		id: 6,
		name: "Ravshan",
		lastMessage: ":Prastata",
		unread: 1,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: ":Prastata",
				sender: "other",
				timestamp: new Date(Date.now() - 345600000),
			},
		],
	},
	{
		id: 7,
		name: "Нодира",
		lastMessage: "Детские болезни:",
		unread: 0,
		hasImage: true,
		messages: [
			{
				id: 1,
				text: "Детские болезни:",
				sender: "other",
				timestamp: new Date(Date.now() - 432000000),
			},
		],
	},
	{
		id: 8,
		name: "Hayitboboyev Diyorbek",
		lastMessage: "Sizni nima bezovta qiladi?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Salom",
				sender: "other",
				timestamp: new Date(Date.now() - 518400000),
			},
			{
				id: 2,
				text: "Sizni nima bezovta qiladi?",
				sender: "user",
				timestamp: new Date(Date.now() - 518300000),
			},
		],
	},
	{
		id: 9,
		name: "Бочарова Мафтуна",
		lastMessage:
			"Йу́гон ичакда эрозия бор екан70см жойда ичим 5-6кунда зорга келади...",
		unread: 2,
		hasImage: false,
		messages: [
			{
				id: 1,
				text:
					"Йу́гон ичакда эрозия бор екан70см жойда ичим 5-6кунда зорга келади...",
				sender: "other",
				timestamp: new Date(Date.now() - 604800000),
			},
		],
	},
	{
		id: 10,
		name: "Abbos",
		lastMessage: "Sizni nima bezovta qiladi?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Sizni nima bezovta qiladi?",
				sender: "user",
				timestamp: new Date(Date.now() - 691200000),
			},
		],
	},
	{
		id: 11,
		name: "Diyorbek Norimov",
		lastMessage: "call",
		unread: 4,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "call",
				sender: "other",
				timestamp: new Date(Date.now() - 777600000),
			},
		],
	},
	{
		id: 12,
		name: "user2989887",
		lastMessage: "Sizni nima bezovta qiladi?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Sizni nima bezovta qiladi?",
				sender: "user",
				timestamp: new Date(Date.now() - 864000000),
			},
		],
	},
	{
		id: 13,
		name: "user7568770",
		lastMessage: "Sizni nima bezovta qiladi?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Sizni nima bezovta qiladi?",
				sender: "user",
				timestamp: new Date(Date.now() - 950400000),
			},
		],
	},
	{
		id: 14,
		name: "карабаева малика",
		lastMessage: "Что вас беспокоит?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Что вас беспокоит?",
				sender: "user",
				timestamp: new Date(Date.now() - 1036800000),
			},
		],
	},
	{
		id: 15,
		name: "амонкулов Махмуд",
		lastMessage: "Что вас беспокоит?",
		unread: 0,
		hasImage: false,
		messages: [
			{
				id: 1,
				text: "Что вас беспокоит?",
				sender: "user",
				timestamp: new Date(Date.now() - 1123200000),
			},
		],
	},
];
