export const IconDashboard = ({
	className,
	color = "currentColor",
}: {
	className?: string;
	color?: string;
}) => {
	return (
		<svg
			className={className}
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M3.5 10C2.67157 10 2 9.32843 2 8.50001V3.49999C2 2.67157 2.67157 2 3.5 2H8.5C9.32843 2 10 2.67157 10 3.49999L10 8.50001C10 9.32843 9.32843 10 8.5 10H3.5Z"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M3.5 22C2.67157 22 2 21.3284 2 20.5V15.5C2 14.6716 2.67157 14 3.5 14H8.5C9.32843 14 10 14.6716 10 15.5L10 20.5C10 21.3284 9.32843 22 8.5 22H3.5Z"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M15.5 10C14.6716 10 14 9.32843 14 8.50001V3.49999C14 2.67157 14.6716 2 15.5 2H20.5C21.3284 2 22 2.67157 22 3.49999L22 8.50001C22 9.32843 21.3284 10 20.5 10H15.5Z"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M15.5 22C14.6716 22 14 21.3284 14 20.5V15.5C14 14.6716 14.6716 14 15.5 14H20.5C21.3284 14 22 14.6716 22 15.5L22 20.5C22 21.3284 21.3284 22 20.5 22H15.5Z"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
