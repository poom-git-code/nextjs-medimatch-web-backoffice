import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@components/ui/Select";
import { GlobeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Locale } from "@i18n/index";

const languages: { value: Locale; label: string }[] = [
	{ value: "en-EN", label: "English" },
	{ value: "th-TH", label: "Thai" },
];

export default function LanguageSwitcher() {
	const { i18n } = useTranslation();
	const { language } = i18n;

	return (
		<Select value={i18n.language} onValueChange={i18n.changeLanguage}>
			<SelectTrigger
				className="w-30 gap-2 flex items-center justify-center font-medium text-sm rounded-full border border-gray-blue-300 bg-white hover:bg-gray-blue-300-hover/10 text-gray-600 h-9 px-3"
				icon={"null"}
			>
				<div className="flex flex-row items-center justify-center gap-2">
					<GlobeIcon className="size-5 text-gray-700/70" />
					<SelectValue />
				</div>
			</SelectTrigger>
			<SelectContent>
				{languages.map((lang) => (
					<SelectItem key={lang.value} value={lang.value}>
						<span className="text-text-gray-body/80">{lang.label}</span>
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
