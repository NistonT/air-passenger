"use client";

import { Button, Input } from "@/shared/ui";
import { useAddService } from "../../hook/useAddService";

export const FormAddService = () => {
	const { register, handleSubmit, errors, onSubmit } = useAddService();

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<div className='mb-4'>
				<Input
					{...register("name", { setValueAs: v => v.trim() })}
					type='text'
					placeholder='Название'
					className='w-full px-3 py-2 text-base'
				/>
				{errors.name && (
					<p className='mt-1 text-sm text-red-600'>{errors.name.message}</p>
				)}
			</div>

			<div className='mb-6'>
				<Input
					{...register("price", { valueAsNumber: true })}
					type='number'
					placeholder='Цена'
					className='w-full px-3 py-2 text-base'
				/>
				{errors.price && (
					<p className='mt-1 text-sm text-red-600'>{errors.price.message}</p>
				)}
			</div>

			<Button type='submit'>Добавить</Button>
		</form>
	);
};
