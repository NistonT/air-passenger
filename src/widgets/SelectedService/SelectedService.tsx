"use client";

import { useSelected } from "@/features/selected/hook/useSelected";
import { toggleService } from "@/features/selected/store/selectedSlice";
import { Button, Card } from "@/shared/ui";

export const SelectedService = () => {
	const { selected, handleSelected, dispatch } = useSelected();

	return (
		<div className='w-full max-w-3xl mx-auto px-4 py-6'>
			{!selected.isOpen ? (
				<button
					type='button'
					onClick={() => dispatch(toggleService())}
					className='w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors flex justify-between'
				>
					<div>Показать выбранные услуги</div>
					<div className='flex gap-2.5'>
						<div>({selected.services.length})</div>
						<div>{selected.result} ₽</div>
					</div>
				</button>
			) : (
				<div className='bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden'>
					<div className='flex justify-between items-center p-4 border-b border-gray-100'>
						<h3 className='text-lg font-semibold text-gray-900'>
							Выбранные услуги ({selected.services.length})
						</h3>
						<button
							onClick={() => dispatch(toggleService())}
							className='text-gray-500 hover:text-gray-700 focus:outline-none'
							aria-label='Закрыть'
						>
							Закрыть
						</button>
					</div>

					<div className='p-4'>
						{selected.services.length === 0 ? (
							<p className='text-gray-500 text-center py-6'>
								Нет выбранных услуг
							</p>
						) : (
							<div className='space-y-3'>
								{selected.services.map(service => (
									<Card
										key={service.id}
										name={service.name}
										price={service.price}
										isSelected={service.isSelected}
										onClick={() => handleSelected(service)}
									/>
								))}
							</div>
						)}
					</div>

					<div className='px-4 py-4 bg-gray-50 border-t border-gray-100'>
						<div className='flex justify-between items-center'>
							<span className='font-medium text-gray-700'>Итого:</span>
							<span className='text-lg font-bold text-gray-900'>
								{selected.result} ₽
							</span>
						</div>
						<Button>Оформить</Button>
					</div>
				</div>
			)}
		</div>
	);
};
