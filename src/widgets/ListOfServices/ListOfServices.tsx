"use client";
import type { RootState } from "@/app/store/store";
import {
	addService,
	deleteService,
} from "@/features/selected/store/selectedSlice";
import { selectedService } from "@/features/service/store/serviceSlice";
import type { IItem } from "@/shared/types";
import { Card } from "@/shared/ui";
import { useDispatch, useSelector } from "react-redux";

export const ListOfServices = () => {
	const services = useSelector((state: RootState) => state.service.services);

	const dispatch = useDispatch();

	const handleAddSelected = (data: IItem) => {
		if (data.isSelected) {
			dispatch(selectedService(data.id));
			dispatch(deleteService(data.id));
		} else {
			dispatch(addService(data));
			dispatch(selectedService(data.id));
		}
	};

	return (
		<div className='w-full max-w-3xl mx-auto px-4 py-6'>
			<h2 className='text-xl font-bold text-gray-900 mb-5'>Услуги</h2>
			<div className='space-y-4'>
				{services.map(service => (
					<Card
						key={service.id}
						name={service.name}
						price={service.price}
						isSelected={service.isSelected}
						onClick={() => handleAddSelected(service)}
					/>
				))}
			</div>
		</div>
	);
};
