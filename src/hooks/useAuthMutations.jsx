import { useMutation } from "@tanstack/react-query";
import { api } from "../data/mockData";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export function useLogin() {
  const { login } = useContext(AuthContext);


  return useMutation({
    mutationFn: ({ email, password }) => api.login(email, password),
    onSuccess: (user) => {
      login(user);
    },
  });
}

export function useRegister() {
  const { login } = useContext(AuthContext);

  return useMutation({
    mutationFn: ({ name, email, password, role }) =>
      api.register(name, email, password, role),
    onSuccess: (user) => {
      login(user);
    },
  });
}
