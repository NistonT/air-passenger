type Props = {
	name: string;
	price: number;
	isSelected: boolean;
	onClick?: () => void;
};

export const Card = ({ name, price, isSelected, onClick }: Props) => {
	return (
		<div
			className={`p-4 rounded-xl border transition-all duration-200 ${
				isSelected
					? "border-blue-500 bg-blue-50 shadow-sm"
					: "border-gray-200 bg-white hover:border-gray-300"
			}`}
		>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
				<div className='min-w-0 flex-1'>
					<h3 className='font-semibold text-gray-900 text-base truncate'>
						{name}
					</h3>
					<p className='text-sm text-gray-500 mt-1'>
						{price === 0 ? "Бесплатно" : `${price} ₽`}
					</p>
				</div>

				<button
					className={`w-full sm:w-auto px-4 py-2 rounded-lg font-medium text-sm transition-colors whitespace-nowrap ${
						isSelected
							? "bg-red-500 text-white hover:bg-red-600 active:bg-red-700"
							: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
					}`}
					onClick={onClick}
				>
					{isSelected ? "Удалить" : "Добавить"}
				</button>
			</div>
		</div>
	);
};
