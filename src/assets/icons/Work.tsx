export const IconWork = ({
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
				d="M20.1971 7.5H3.69725C2.86883 7.5 2.19727 8.17157 2.19727 8.99999V19.4999C2.19727 20.3283 2.86883 20.9999 3.69725 20.9999H20.1971C21.0255 20.9999 21.6971 20.3283 21.6971 19.4999V8.99999C21.6971 8.17157 21.0255 7.5 20.1971 7.5Z"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M2.19727 13.5H21.6971"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M11.9473 12V15"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M16.4472 7.49996C16.4472 6.3065 15.9731 5.16192 15.1292 4.31801C14.2853 3.4741 13.1407 3 11.9472 3V3C10.7538 3 9.60918 3.4741 8.76527 4.31801C7.92137 5.16192 7.44727 6.3065 7.44727 7.49996"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
