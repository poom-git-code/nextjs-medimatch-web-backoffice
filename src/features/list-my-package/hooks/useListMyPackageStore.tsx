import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { PackagesAvailable } from "@services/packageService";

interface ListMyPackageState {
	myPackages: PackagesAvailable[];
	openModal: boolean;
}

interface ListMyPackageActions {
	setMyPackages: (packages: PackagesAvailable[]) => void;
	setOpenModal: (open: boolean) => void;
}

type ListMyPackageStore = ListMyPackageState & ListMyPackageActions;

const createListMyPackageStore = () =>
	createStore<ListMyPackageStore>()((set) => ({
		myPackages: [],
		openModal: false,
		setMyPackages: (packages) => set({ myPackages: packages }),
		setOpenModal: (open) => set({ openModal: open }),
	}));

const ListMyPackageStoreContext = createContext<ReturnType<typeof createListMyPackageStore> | null>(
	null,
);

export const ListMyPackageStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(createListMyPackageStore);
	return (
		<ListMyPackageStoreContext.Provider value={store}>{children}</ListMyPackageStoreContext.Provider>
	);
};

export const useListMyPackageStore = () => {
	const value = React.useContext(ListMyPackageStoreContext);
	if (!value) {
		throw new Error("useListMyPackageStore must be used within ListMyPackageStoreProvider");
	}
	return useStore(value);
};
