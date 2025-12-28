type Props = {
	placeholder?: string;
	type?: string;
	className?: string;
};

export const Input = ({
	placeholder,
	type = "text",
	className = "",
	...props
}: Props) => {
	return (
		<input
			type={type}
			placeholder={placeholder}
			className={`px-3 py-2 border rounded-md w-full ${className}`}
			{...props}
		/>
	);
};
