import { IItem } from "../types/item";

export const additionalServices: IItem[] = [
	{ id: "seat_window", name: "Место у окна", price: 499, isSelected: false },
	{ id: "seat_aisle", name: "Место у прохода", price: 399, isSelected: false },
	{
		id: "seat_front",
		name: "Место в первом ряду",
		price: 899,
		isSelected: false,
	},
	{
		id: "seat_exit",
		name: "Место у аварийного выхода",
		price: 799,
		isSelected: false,
	},
	{
		id: "baggage_20",
		name: "Доп. багаж 20 кг",
		price: 1200,
		isSelected: false,
	},
	{
		id: "baggage_30",
		name: "Доп. багаж 30 кг",
		price: 1800,
		isSelected: false,
	},
	{
		id: "sports_bag",
		name: "Спортивное снаряжение",
		price: 1500,
		isSelected: false,
	},
	{
		id: "pet_cabin",
		name: "Перевозка животного в салоне",
		price: 2500,
		isSelected: false,
	},
	{
		id: "pet_hold",
		name: "Перевозка животного в багажнике",
		price: 2000,
		isSelected: false,
	},
	{
		id: "standard_meal",
		name: "Стандартное питание",
		price: 0,
		isSelected: false,
	},
	{
		id: "vegetarian_meal",
		name: "Вегетарианское меню",
		price: 250,
		isSelected: false,
	},
	{ id: "keto_meal", name: "Кето-меню", price: 300, isSelected: false },
	{ id: "kosher_meal", name: "Кошерное меню", price: 350, isSelected: false },
	{ id: "halal_meal", name: "Халяльное меню", price: 300, isSelected: false },
	{
		id: "priority_boarding",
		name: "Приоритетная посадка",
		price: 299,
		isSelected: false,
	},
	{
		id: "fast_track",
		name: "Fast Track (ускоренный контроль)",
		price: 450,
		isSelected: false,
	},
	{
		id: "lounge_access",
		name: "Доступ в бизнес-зал",
		price: 1999,
		isSelected: false,
	},
	{ id: "wifi_onboard", name: "Wi-Fi на борту", price: 399, isSelected: false },
	{
		id: "extra_legroom",
		name: "Дополнительное место для ног",
		price: 699,
		isSelected: false,
	},
	{
		id: "travel_insurance",
		name: "Страховка от задержки рейса",
		price: 299,
		isSelected: false,
	},
];
