import { AddService, ListOfServices, SelectedService } from "@/widgets";

export const Main = () => {
	return (
		<>
			<SelectedService />
			<AddService />
			<ListOfServices />
		</>
	);
};
