import selectedReducer from "@/features/selected/store/selectedSlice";
import serviceReducer from "@/features/service/store/serviceSlice";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
	reducer: {
		service: serviceReducer,
		selected: selectedReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
