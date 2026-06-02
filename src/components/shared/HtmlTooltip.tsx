import { styled, Tooltip, tooltipClasses } from "@mui/material";
import React from "react";

const HtmlTooltip = styled(({ className, ...props }: any) => {
	const [open, setOpen] = React.useState(false);

	// ฟังก์ชันสำหรับปิด Tooltip
	const handleClose = () => setOpen(false);
	const handleOpen = () => setOpen(true);

	React.useEffect(() => {
		if (open) {
			// เมื่อมีการ scroll ให้สั่งปิด Tooltip ทันที
			window.addEventListener("scroll", handleClose, true);
		}
		return () => {
			window.removeEventListener("scroll", handleClose, true);
		};
	}, [open]);

	return (
		<Tooltip
			{...props}
			open={open}
			onClose={handleClose}
			onOpen={handleOpen}
			classes={{ popper: className }}
			// slotProps={{
			// 	popper: {
			// 		sx: {
			// 			// ป้องกันไม่ให้ Tooltip ขวางการ scroll
			// 			pointerEvents: "none",
			// 		},
			// 	},
			// }}
		/>
	);
})(({ theme }) => ({
	[`& .${tooltipClasses.tooltip}`]: {
		backgroundColor: "#ffffff",
		color: "rgba(0, 0, 0, 0.87)",
		maxWidth: 450,
		padding: 0,
		boxShadow: "0px 5px 12px 0px #0000001A",
		borderRadius: "12px",
		border: "1px solid #F0F0F0",
		fontFamily: "inherit",
		"& *": {
			fontFamily: "inherit",
		},
	},
}));

export default HtmlTooltip;
