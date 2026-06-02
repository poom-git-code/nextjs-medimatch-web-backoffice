export const IconWifiOn = ({ className, color }: { className?: string; color?: string }) => {
	return (
		<svg
			className={className}
			width="10"
			height="7"
			viewBox="0 0 10 7"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M2.00565 3.59354C3.65956 1.98835 6.34108 1.98835 7.99499 3.59354M3.50298 5.04677C4.32994 4.24417 5.6707 4.24417 6.49766 5.04677M5.00032 6.5L5.00909 6.49149M0.5 2.30905C2.98528 -0.103018 7.01472 -0.103018 9.5 2.30905"
				stroke={color || "#673404"}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
