import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { serviceSchema, TServiceFormValues } from "../model";
import { addService } from "../store/serviceSlice";

export const useAddService = () => {
	const dispatch = useDispatch();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TServiceFormValues>({
		resolver: zodResolver(serviceSchema),
		defaultValues: {
			price: 0,
		},
	});

	const onSubmit: SubmitHandler<TServiceFormValues> = data => {
		dispatch(addService(data));
		reset();
	};

	return { register, handleSubmit, errors, onSubmit };
};
