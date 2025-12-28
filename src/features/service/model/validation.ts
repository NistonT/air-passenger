import z from "zod";

export const serviceSchema = z.object({
	name: z
		.string()
		.min(3, "Название обязательно")
		.max(20, "Название не может быть такой длиной"),
	price: z
		.number()
		.min(0, "Цена не может быть отрицательной")
		.max(999999, "Цена не может быть такой высокой"),
});

export type TServiceFormValues = z.infer<typeof serviceSchema>;
