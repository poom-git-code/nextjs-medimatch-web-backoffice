import Head from "next/head";
import { useRouter } from "next/router";
import IconLogo from "@assets/images/icon-logo.png";
import { Button } from "@components/ui/Button";
import { useKeycloak } from "@providers/KeycloakProvider";

const page = () => {
	const router = useRouter();
	const { logout } = useKeycloak();

	return (
		<>
			<Head>
				<title>403 - ไม่มีสิทธิ์เข้าถึง</title>
			</Head>
			<div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
				<img src={IconLogo.src} alt="MediAct" className="mb-12 h-8 w-auto" />

				<div className="text-center max-w-md">
					<p className="text-[120px] font-extrabold leading-none text-text-promary-600 mb-4 select-none">
						403
					</p>
					<h1 className="text-2xl font-bold text-gray-900 mb-3">ไม่มีสิทธิ์เข้าถึง</h1>
					<p className="text-gray-500 mb-10 leading-relaxed">
						คุณไม่ได้รับอนุญาตให้เข้าถึงหน้านี้
						<br />
						กรุณาติดต่อผู้ดูแลระบบหากคิดว่านี่เป็นข้อผิดพลาด
					</p>
					<div className="flex gap-3 justify-center">
						<Button variant="primaryOutline" size="l" onClick={() => logout()}>
							ออกจากระบบ
						</Button>
						<Button variant="primary" size="l" onClick={() => router.replace("/")}>
							กลับหน้าหลัก
						</Button>
					</div>
				</div>
			</div>
		</>
	);
};

export default page;
