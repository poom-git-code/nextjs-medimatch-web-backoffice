import { ActionChip } from "@components/shared/ActionChip";
import { cn } from "@libs/utils/css";
import { PackagesAvailable } from "@services/packageService";
import React from "react";
import { useTranslation } from "react-i18next";

const ChevronLeftIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M12.5 15L7.5 10L12.5 5"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

const ChevronRightIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M7.5 15L12.5 10L7.5 5"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

const PackageCard = ({
	className,
	classNameFooter,
	containerStack,
	data,
	onClick = () => {},
}: {
	className?: string;
	classNameFooter?: string;
	containerStack?: string;
	data: PackagesAvailable[];
	onClick?: (data: PackagesAvailable) => void;
}) => {
	const { t } = useTranslation("credit_management");
	const [select, setSelect] = React.useState(0);

	const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);

	React.useEffect(() => {
		if (select > 0 && cardRefs.current[select - 1]) {
			cardRefs.current[select - 1]?.scrollIntoView({
				behavior: "smooth",
				block: "nearest",
				inline: "center",
			});
		}
	}, [select]);

	return (
		<div className={cn("overflow-x-auto scroll-smooth hide-scrollbar", className)}>
			<div className={cn("overflow-x-auto hide-scrollbar", containerStack)}>
				<div className="flex flex-col sm:flex-row gap-6 pb-2 items-stretch">
					{data?.map((item: PackagesAvailable, index: number) => (
						<div
							key={index}
							ref={(el: HTMLDivElement | null) => {
								cardRefs.current[index] = el;
							}}
							className="w-full sm:w-auto sm:min-w-85 shrink-0"
						>
							<Card
								select={select}
								data={item}
								index={index}
								onClick={(item: PackagesAvailable) => {
									onClick(item);
									setSelect(index + 1);
								}}
							/>
						</div>
					))}

					{data?.length === 0 && (
						<div className="text-[14px] text-text-dark-blue-gray">
							{t("package_card.no_packages_available")}
						</div>
					)}
				</div>
			</div>

			<div className={cn(classNameFooter)}>
				{data?.length !== 0 && (
					<div className="flex justify-end items-center w-full">
						<span className="text-text-gray-blue! text-[14px] md:text-[16px] font-medium mr-2 [@media(min-width:600px)]:mr-0">
							{select}/{data?.length}
						</span>
						<div className="flex flex-col [@media(min-width:600px)]:flex-row">
							<button
								className="cursor-pointer"
								onClick={() => {
									const next = Math.max(1, select - 1);
									setSelect(next);
									onClick(data[next - 1]);
								}}
							>
								<ChevronLeftIcon className="text-primary-active-500 rotate-90 [@media(min-width:600px)]:rotate-0" />
							</button>
							<button
								className="cursor-pointer"
								onClick={() => {
									const next = Math.min(data.length, select + 1);
									setSelect(next);
									onClick(data[next - 1]);
								}}
							>
								<ChevronRightIcon className="text-primary-active-500 rotate-90 [@media(min-width:600px)]:rotate-0" />
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

const Card = ({
	select,
	data,
	index,
	onClick = () => {},
}: {
	select: number;
	data: PackagesAvailable;
	index: number;
	onClick?: (data: PackagesAvailable) => void;
}) => {
	const { t } = useTranslation("credit_management");
	const packageFullTime = Boolean(data.package.type === "FULLTIME");
	const isUnlimited = data.creditsTotal === -1;
	const progress = isUnlimited ? 100 : (data.creditsUsed / data.creditsTotal) * 100;

	return (
		<div
			className={cn(
				"w-full sm:min-w-85 p-6 bg-white gap-4 sm:gap-0.5 flex flex-col items-stretch rounded-3xl shadow-package-card border border-neutral-gray-100 cursor-pointer transition-all duration-200",
				select === index + 1 && "border-info-blue-primary! shadow-2xl",
			)}
			onClick={() => {
				onClick(data);
			}}
		>
			<div className="w-full">
				<p className="font-semibold text-[16px] text-text-neutral-gray-500 line-clamp-2 wrap-break-words">
					{data.package.name}
				</p>
				<div className="flex sm:block flex-row sm:flex-col justify-between">
					<ActionChip
						size={"credit_management"}
						value={packageFullTime ? t("package_card.full_time") : t("package_card.part_time")}
						variant={packageFullTime ? "primaryBlue" : "Verified"}
						className="mt-2"
					/>
				</div>
			</div>

			<div className="my-2 border-t border-divider-gray" />

			<div>
				<div className="flex flex-row justify-between w-full">
					<p className="font-medium text-[16px] text-text-dark-blue-gray">
						{packageFullTime
							? t("my_packace.card.job_posts")
							: t("my_packace.card.hiring_position")}
					</p>
					<p className="font-medium text-[16px] text-text-dark-blue-gray ml-2">
						{`${data.creditsUsed}/${isUnlimited ? t("unlimited") : data.creditsTotal}`}
					</p>
				</div>

				<div className="w-full mt-2">
					<div className="h-2 rounded-full bg-progress-track overflow-hidden">
						<div
							className="h-full rounded-full bg-info-blue-primary transition-all duration-300"
							style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

PackageCard.displayName = "PackageCard";

export default PackageCard;
