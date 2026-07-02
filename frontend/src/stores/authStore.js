import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("auth"))?.user || null,
  token: JSON.parse(localStorage.getItem("auth"))?.token || null,

  setLogin: (user, token) => {
    localStorage.setItem(
      "auth",
      JSON.stringify({
        user,
        token,
      })
    );

    set({
      user,
      token,
    });
  },

  logout: () => {
    localStorage.removeItem("auth");

    set({
      user: null,
      token: null,
    });
  },
}));

export default useAuthStore;