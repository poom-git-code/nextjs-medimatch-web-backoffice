import { usePathname } from "next/navigation";

export const useGenerateBreadcrumbs = (navConfig: any[]) => {
	const pathname = usePathname();

	const breadcrumbs: { label: string; href: string }[] = [];

	navConfig.forEach((section) => {
		// 1. ตรวจสอบ Section หลักก่อน (เช่น Dashboard)
		// ใช้ startsWith เพื่อรองรับ path ย่อยภายใต้ section นั้น
		if (section.href && pathname.startsWith(section.href)) {
			breadcrumbs.push({ label: section.section, href: section.href });
		}

		// 2. ตรวจสอบในรายการย่อย (items)
		if (section.items) {
			// ค้นหา item ที่มี href ใกล้เคียงกับ pathname มากที่สุด
			const activeSubItem = section.items.find((item: any) => {
				// ตรวจสอบว่า pathname ปัจจุบันขึ้นต้นด้วย item.href หรือไม่
				return pathname.startsWith(item.href);
			});

			if (activeSubItem) {
				// เพิ่ม Section หลัก (ถ้ายังไม่มีใน breadcrumbs)
				if (breadcrumbs.every((b) => b.label !== section.section)) {
					// breadcrumbs.push({
					// 	label: section.section,
					// 	href: section.items[0].href,
					// });
				}

				// เพิ่มชื่อ Sub Item หลัก (เช่น Job List)
				breadcrumbs.push({
					label: activeSubItem.label,
					href: activeSubItem.href,
				});

				// 3. จัดการกรณี path ย่อยลึกลงไปอีก
				// ตัดส่วนที่เป็น base href ออกเพื่อดูว่าเหลือส่วนขยายอะไรบ้าง
				const subPath = pathname.replace(activeSubItem.href, "");

				if (subPath && subPath !== "/") {
					// แยก segment ที่เหลือ (เช่น "create-job") มาทำเป็น Label
					const segments = subPath.split("/").filter(Boolean);

					segments.forEach((segment: any, index: number) => {
						// เปลี่ยน slug เช่น "create-job" ให้เป็น "Create Job"
						const label = segment
							.split("-")
							.map((word: any) => word.charAt(0).toUpperCase() + word.slice(1))
							.join(" ");

						// สร้าง href สะสมตามลำดับ segment
						const currentHref = activeSubItem.href + segments.slice(0, index + 1).join("/") + "/";

						breadcrumbs.push({
							label: label,
							href: currentHref,
						});
					});
				}
			}
		}
	});

	return breadcrumbs;
};
