import { api } from "./api";

export const notificacaoService = {
  listar: async () => {
    const resposta = await api.get("/notificacoes");
    return resposta.data;
  },

  alterarLeitura: async (id, lida) => {
    const resposta = await api.put(`/notificacoes/${id}/lida`, {
      lida,
    });
    return resposta.data;
  },

  excluir: async (id) => {
    const resposta = await api.delete(`/notificacoes/${id}`);
    return resposta.data;
  },
};