import { additionalServices } from "@/shared/data/services";
import type { IItem } from "@/shared/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

interface IServiceSlice {
	services: IItem[];
}

const initialState: IServiceSlice = {
	services: additionalServices,
};

export const serviceSlice = createSlice({
	name: "serviceSlice",
	initialState,
	reducers: {
		addService: (
			state,
			action: PayloadAction<Omit<IItem, "id" | "isSelected">>
		) => {
			state.services.push({
				id: uuidv4(),
				name: action.payload.name,
				price: action.payload.price,
				isSelected: false,
			});
		},

		selectedService: (state, action: PayloadAction<string>) => {
			const service = state.services.findIndex(s => s.id === action.payload);

			if (service !== -1) {
				state.services[service].isSelected =
					!state.services[service].isSelected;
			}
		},

		deleteService: (state, action: PayloadAction<string>) => {
			state.services = state.services.filter(s => s.id !== action.payload);
		},
	},
});

export const { addService, selectedService, deleteService } =
	serviceSlice.actions;
export default serviceSlice.reducer;
