import { api } from "./api";

export const historicoService = {
  listar: async () => {
    const resposta = await api.get("/historico");
    return resposta.data;
  },

  excluir: async (id) => {
    const resposta = await api.delete(`/historico/${id}`);
    return resposta.data;
  },
};