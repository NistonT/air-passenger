import { FormAddService } from "@/features/service/ui/Form/FormAddService";

export const AddService = () => {
	return (
		<div className='w-full max-w-3xl mx-auto p-4 sm:p-6'>
			<h2 className='text-lg font-semibold text-gray-800 mb-4'>
				Добавить услугу
			</h2>
			<FormAddService />
		</div>
	);
};
