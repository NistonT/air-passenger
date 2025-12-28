import { ReactNode } from "react";

type Props = {
	children: ReactNode;
	type?: "submit" | "button";
	onClick?: () => void;
};

export const Button = ({ children, type = "button", onClick }: Props) => {
	return (
		<button
			onClick={onClick}
			type={type}
			className='w-full py-3 px-4 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors'
		>
			{children}
		</button>
	);
};
