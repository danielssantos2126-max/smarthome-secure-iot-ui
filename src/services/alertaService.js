import { api } from "./api";

export const alertaService = {
  listar: async () => {
    const resposta = await api.get("/alertas");
    return resposta.data;
  },

  alterarLeitura: async (id, lido) => {
    const resposta = await api.put(`/alertas/${id}/lido`, {
      lido,
    });

    return resposta.data;
  },
};