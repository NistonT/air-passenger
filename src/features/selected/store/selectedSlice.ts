import { IItem } from "@/shared/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ISelectedSlice {
	services: IItem[];
	isOpen: boolean;
	result: number;
}

const initialState: ISelectedSlice = {
	services: [],
	isOpen: false,
	result: 0,
};

export const selectedSlice = createSlice({
	name: "selectedSlice",
	initialState,
	reducers: {
		addService: (state, action: PayloadAction<Omit<IItem, "isSelected">>) => {
			state.services.push({
				id: action.payload.id,
				name: action.payload.name,
				price: action.payload.price,
				isSelected: true,
			});
			state.result = state.services.reduce((sum, item) => sum + item.price, 0);
		},
		deleteService: (state, action: PayloadAction<string>) => {
			state.services = state.services.filter(s => s.id !== action.payload);
			state.result = state.services.reduce((sum, item) => sum + item.price, 0);
		},

		toggleService: state => {
			state.isOpen = !state.isOpen;
		},

		resultService: state => {
			state.result = state.services.reduce((sum, item) => sum + item.price, 0);
		},
	},
});

export const { addService, deleteService, toggleService, resultService } =
	selectedSlice.actions;
export default selectedSlice.reducer;
