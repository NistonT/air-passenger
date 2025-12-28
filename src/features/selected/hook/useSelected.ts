import type { RootState } from "@/app/store/store";

import { selectedService } from "@/features/service/store/serviceSlice";
import type { IItem } from "@/shared/types";
import { useDispatch, useSelector } from "react-redux";
import { deleteService } from "../store/selectedSlice";

export const useSelected = () => {
	const selected = useSelector((state: RootState) => state.selected);
	const dispatch = useDispatch();

	const handleSelected = (data: IItem) => {
		if (data.isSelected) {
			dispatch(selectedService(data.id));
			dispatch(deleteService(data.id));
		}
	};

	return { selected, handleSelected, dispatch };
};
