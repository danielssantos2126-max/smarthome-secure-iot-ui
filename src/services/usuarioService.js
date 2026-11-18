import { api } from "./api";

export const usuarioService = {
  login: async (email, senha) => {
    const resposta = await api.post("/usuarios/login", {
      email: email.trim(),
      senha,
    });

    return resposta.data;
  },

  cadastrar: async (usuario) => {
    const resposta = await api.post("/usuarios", usuario);

    return resposta.data;
  },
};