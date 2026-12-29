import {create} from 'zustand';

const useUserStore = create((set) => ({
	userEmail: "",
	userName: "",
	setUser: (user) => set({
		userEmail: user?.email_id ?? "",
		userName: user?.user_name ?? "",
	}),
}));

export default useUserStore;
