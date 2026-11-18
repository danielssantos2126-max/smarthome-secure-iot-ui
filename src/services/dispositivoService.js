import { api } from "./api";

export const dispositivoService = {
  listar: async () => {
    const resposta = await api.get("/dispositivos");
    return resposta.data;
  },

  alternar: async (id) => {
    const resposta = await api.put(`/dispositivos/${id}/toggle`);
    return resposta.data;
  },

  definirSeguranca: async (ativo) => {
    const resposta = await api.put(`/dispositivos/seguranca`, 
      { ativo: ativo, 
    });
    return resposta.data;
  },
};