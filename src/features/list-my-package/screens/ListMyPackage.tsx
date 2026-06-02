import { ListMyPackageStoreProvider } from "../hooks/useListMyPackageStore";
import { MyPackages } from "../components/MyPackages";
import { ModalViewAllMyPackage } from "../components/modal-dialog/ModalViewAllMyPackage";

const ListMyPackageScreen: React.FC = () => (
	<ListMyPackageStoreProvider>
		<MyPackages />
		<ModalViewAllMyPackage />
	</ListMyPackageStoreProvider>
);

ListMyPackageScreen.displayName = "ListMyPackageScreen";

export { ListMyPackageScreen };
