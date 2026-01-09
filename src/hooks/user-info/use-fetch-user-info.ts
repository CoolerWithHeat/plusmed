import { useAuthStore } from "../../stores/auth-store";

export function useFetchUserInfo() {
  const { auth: { user } } = useAuthStore();

  if (user) {

  }
}
