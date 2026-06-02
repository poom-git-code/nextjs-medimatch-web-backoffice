export const IconClock = ({ className, color }: { className?: string; color?: string }) => {
	return (
		<svg
			className={className}
			width="20"
			height="20"
			viewBox="0 0 20 20"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M13.0588 13.1987C13.5827 13.3733 14.149 13.0902 14.3237 12.5662C14.4983 12.0423 14.2152 11.476 13.6912 11.3013L13.375 12.25L13.0588 13.1987ZM10 11.125H9C9 11.5554 9.27543 11.9376 9.68377 12.0737L10 11.125ZM11 6.42087C11 5.86858 10.5523 5.42087 10 5.42087C9.44771 5.42087 9 5.86858 9 6.42087H10H11ZM13.375 12.25L13.6912 11.3013L10.3162 10.1763L10 11.125L9.68377 12.0737L13.0588 13.1987L13.375 12.25ZM10 11.125H11V6.42087H10H9V11.125H10ZM19 10H18C18 14.4183 14.4183 18 10 18V19V20C15.5228 20 20 15.5228 20 10H19ZM10 19V18C5.58172 18 2 14.4183 2 10H1H0C0 15.5228 4.47715 20 10 20V19ZM1 10H2C2 5.58172 5.58172 2 10 2V1V0C4.47715 0 0 4.47715 0 10H1ZM10 1V2C14.4183 2 18 5.58172 18 10H19H20C20 4.47715 15.5228 0 10 0V1Z"
				fill={color || "#6B747E"}
			/>
		</svg>
	);
};

export const IconClockEdit = ({
	className,
	color = "#06B5ED",
}: {
	className?: string;
	color?: string;
}) => {
	return (
		<svg
			className={className}
			width="23"
			height="20"
			viewBox="0 0 23 20"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M13.375 12.25L10 11.125V6.42087M19 10C19 5.02944 14.9706 1 10 1C5.02944 1 1 5.02944 1 10C1 14.9706 5.02944 19 10 19C13.3313 19 16.2398 17.1901 17.796 14.5M16.5311 9.01234L18.7811 11.2623L21.0311 9.01234"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

export const IconChartBreakoutCircle = ({
	className,
	color = "#6B747E",
}: {
	className?: string;
	color?: string;
}) => {
	return (
		<svg
			className={className}
			width="22"
			height="22"
			viewBox="0 0 22 22"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M1.56698 12.3257C6.10283 12.3257 12.3396 12.8927 12.9066 8.92379M12.9066 8.92379H9.50472M12.9066 8.92379V13M12.8292 1V3.44697M20.2 8.37075H17.753M17.9321 3.26792L16.3085 4.88888M8.2 1.30244C4.05945 2.36814 1 6.12678 1 10.6C1 15.9019 5.29807 20.2 10.6 20.2C15.2867 20.2 19.189 16.8415 20.0315 12.4"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

export const IconClockJobEditHistory = ({
	className,
	color = "#0B77C6",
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
				d="M19.5047 12C19.5047 16.9706 15.4742 21 10.5023 21C5.53048 21 1.5 16.9706 1.5 12C1.5 7.02944 5.53048 3 10.5023 3C13.8345 3 16.7438 4.80989 18.3003 7.5M17.0351 12.9877L19.2857 10.7377L21.5363 12.9877M13.875 14.4541L10.5 13.3291V8.625"
				stroke={color}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
