import { notifyStoredChange } from "./useStoredValue";

export const login = (username: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("scoredeep_auth", "true");
    localStorage.setItem("scoredeep_user", username);
    notifyStoredChange();
  }
};

export const logout = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("scoredeep_auth");
    localStorage.removeItem("scoredeep_user");
    notifyStoredChange();
  }
};

export const isAuthenticated = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("scoredeep_auth") === "true";
  }
  return false;
};