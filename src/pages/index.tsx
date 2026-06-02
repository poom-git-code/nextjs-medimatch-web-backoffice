import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resolveApplicationPath } from "@shared/types/applicationPath";

export default function page() {
	const router = useRouter();

	useEffect(() => {
		router.replace(resolveApplicationPath('/jobs/job-list'));
	}, []);

	return <></>;
}
