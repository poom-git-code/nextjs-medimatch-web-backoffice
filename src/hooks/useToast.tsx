import { ActionableHook } from "@shared/types/hook";
import { toast } from "sonner";

type Action = {
	success: (message: string, description?: string) => void;
	error: (message: string, description?: string) => void;
	info: (message: string, description?: string) => void;
	warning: (message: string, description?: string) => void;
};

export default function useToast(): ActionableHook<unknown, Action> {
	return {
		state: {},
		actions: {
			success: (message: string, description?: string) => {
				toast.success(
					<span className="text-text-components-alert-success! font-medium! text-[16px]">
						{message}
					</span>,
					{
						description: (
							<span className="text-text-components-alert-success! font-normal! text-[14px]">
								{description}
							</span>
						),
					},
				);
			},
			error: (message: string, description?: string) => {
				toast.error(message, {
					description: description,
				});
			},
			warning: (message: string, description?: string) => {
				toast.warning(message, {
					description: description,
				});
			},
			info: (message: string, description?: string) => {
				toast.info(message, {
					description: description,
				});
			},
		},
	};
}
