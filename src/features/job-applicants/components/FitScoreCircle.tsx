const getFitScoreColor = (score: number): string => {
	if (score >= 81) return "#35D2AB";
	if (score >= 51) return "#FAC38E";
	return "#96A4B1";
};

interface FitScoreCircleProps {
	score: number;
}

export const FitScoreCircle = ({ score }: FitScoreCircleProps) => {
	const radius = 18;
	const circumference = 2 * Math.PI * radius;
	const progress = (score / 100) * circumference;
	const color = getFitScoreColor(score);

	return (
		<div className="relative inline-flex items-center justify-center w-11 h-11">
			<svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
				<circle cx="22" cy="22" r={radius} fill="none" stroke="#EFEFEF" strokeWidth="4" />
				<circle
					cx="22"
					cy="22"
					r={radius}
					fill="none"
					stroke={color}
					strokeWidth="4"
					strokeDasharray={`${progress} ${circumference - progress}`}
					strokeLinecap="round"
				/>
			</svg>
			<span className="absolute text-[9px] font-bold leading-none" style={{ color }}>
				{score}%
			</span>
		</div>
	);
};
