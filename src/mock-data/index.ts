import { nanoid } from "nanoid";

export const pharmacies = [
	{
		id: nanoid(),
		name: "Gloriamed",
		address: "Buxoro shahri.",
		workingHours: "8:00 - 22:00",
		days: "Monday-Sunday",
	},
	{
		name: "Medicenter",
		id: nanoid(),
		address: "Toshkent shahri.",
		workingHours: "9:00 - 18:00",
		days: "Monday-Friday",
	},
	{
		name: "Gloriamed",
		id: nanoid(),
		address: "Buxoro shahri.",
		workingHours: "8:00 - 22:00",
		days: "Monday-Sunday",
	},
	{
		name: "Gloriamed",
		id: nanoid(),
		address: "Buxoro shahri.",
		workingHours: "8:00 - 22:00",
		days: "Monday-Sunday",
	},
	{
		name: "Gloriamed",
		id: nanoid(),
		address: "Buxoro shahri.",
		workingHours: "8:00 - 22:00",
		days: "Monday-Sunday",
	},
	{
		name: "Gloriamed",
		id: nanoid(),
		address: "Buxoro shahri.",
		workingHours: "8:00 - 22:00",
		days: "Monday-Sunday",
	},
	{
		name: "Medicenter",
		address: "Toshkent shahri.",
		workingHours: "9:00 - 18:00",
		days: "Monday-Friday",
		id: nanoid(),
	},
	{
		name: "Medicenter",
		address: "Toshkent shahri.",
		id: nanoid(),
		workingHours: "9:00 - 18:00",
		days: "Monday-Friday",
	},
	{
		name: "Medicenter",
		address: "Toshkent shahri.",
		workingHours: "9:00 - 18:00",
		id: nanoid(),
		days: "Monday-Friday",
	},
	{
		name: "Medicenter",
		address: "Toshkent shahri.",
		workingHours: "9:00 - 18:00",
		days: "Monday-Friday",
		id: nanoid(),
	},
	{
		name: "Medicenter",
		address: "Toshkent shahri.",
		workingHours: "9:00 - 18:00",
		days: "Monday-Friday",
		id: nanoid(),
	},
];

export const timeSlots = [
	"06:00 AM",
	"06:30 AM",
	"7:00 AM",
	"07:30 AM",
	"08:00 AM",
	"08:30 AM",
	"09:00 AM",
	"10:30 AM",
	"11:00 AM",
	"11:30 AM",
	"12:00 PM",
	"12:30 AM",
	"13:00 PM",
	"13:30 PM",
	"14:00 PM",
	"14:30 PM",
	"15:00 PM",
	"15:30 PM",
	"16:00 PM",
	"16:30 PM",
	"17:00 PM",
	"17:30 PM",
	"18:00 PM",
	"18:30 PM",
	"19:00 PM",
	"19:30 PM",
	"20:00 PM",
	"20:30 PM",
	"21:00 PM",
	"21:30 PM",
];

export const doctorAboutInfo = {
	about: {
		title: "Shifokor haqida",
		subtitle:
			"Психолог. Психотерапевт. Аккредитованный гештальт терапевт МГИ. Член Ассоциации психологов Узбекистана.Опыт работы 27 лет.",
		description: `Врачи лечат симптом ( болезнь), а на моих консультациях, Вы узнаете причины: Как и Зачем появилась " болезнь " в вашем теле и способы их трансформации. Не бывает отдельно болезней тела и болезней души. Болезнь и страдание ,последствия неправильного мышления и восприятия, которые вызывают эмоции и реакции тела ( болезнь).Поэтому, если врач не нашёл никакого диагноза и говорит что вы" здоровы", но Вы чувствуете боль, обращайтесь ко мне:`,
		services: [
			"# панические атаки, тревожные состояния, страхи, бессоница, депрессия",
			"# расстройство пищевого поведения, СРК.",
			"# проблемы в семье ( с супругом(ой), детьми, родителями, коллегами и т.д",
			"# заниженная самооценка, проблемы с самореализацией, потеря смысла жизни .",
		],
		callToAction: "Жду Вашего звонка!",
	},
	education: {
		title: "Ta'lim",
		items: ["ТашГПУ. МГИ. И международные школ"],
	},
	workHistory: {
		title: "Ish tarixi",
		items: ['Клиника "Здоровье всем "'],
	},
};

export const consultationPlans = [
	{
		id: "minute",
		label: "Daqida",
		sublabel: "Har daqiqasi",
		price: 5000,
		currency: "so'm",
	},
	{
		id: "1day",
		label: "1 kunlik",
		sublabel: "24 soat",
		price: 105000,
		currency: "so'm",
	},
	{
		id: "3day",
		label: "3 kunlik",
		sublabel: "Har daqiqasi",
		price: 210000,
		currency: "so'm",
	},
	{
		id: "1week",
		label: "1 haftalik",
		sublabel: "7 kun",
		price: 450000,
		currency: "so'm",
	},
	{
		id: "2week",
		label: "2 haftalik",
		sublabel: "14 kun",
		price: 800000,
		currency: "so'm",
	},
	{
		id: "1month",
		label: "1 oylik",
		sublabel: "30 kun",
		price: 1500000,
		currency: "so'm",
	},
];

export const userCards = [
	{
		id: "1",
		cardNumber: "1111 3984 3965 9219",
		holderName: "Sherzod Rajabov",
		balance: 485595,
		currency: "so'm",
		type: "plusmed",
	},
];

