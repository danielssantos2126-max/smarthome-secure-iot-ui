import { useEffect, useState } from "react";
import { alertaService } from "../services/alertaService";

function Alertas({ onVoltar }) {
  const [alertas, setAlertas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [atualizando, setAtualizando] = useState(null);

  useEffect(() => {
    carregarAlertas();
  }, []);

  async function carregarAlertas() {
    try {
      setCarregando(true);
      setErro("");

      const dados = await alertaService.listar();

      const dadosOrdenados = [...dados].sort(
        (a, b) => new Date(b.dataHora) - new Date(a.dataHora)
      );

      setAlertas(dadosOrdenados);
    } catch (error) {
      console.error("Erro ao carregar alertas:", error);
      setErro("Não foi possível carregar os alertas.");
    } finally {
      setCarregando(false);
    }
  }

  async function alterarLeitura(id, lidoAtual) {
    if (atualizando === id) return;
   
    try {
      setAtualizando(id);
      setErro("");
      
      const resposta = await alertaService.alterarLeitura(
        id,
        !lidoAtual
      );

      setAlertas((anteriores) =>
        anteriores.map((alerta) =>
          alerta.id === id ? resposta : alerta
        )
      );
    } catch (error) {
      console.error("Erro ao atualizar alerta:", error);
      setErro("Não foi possível atualizar o alerta.");
    } finally {
      setAtualizando(null);
    }
  }

  function formatarData(data) {
    if (!data) return "";

    return new Date(data).toLocaleString("pt-BR");
  }

  return (
    <div className="alertas-page">
      <header className="alertas-header">
        <h1>Alertas de Segurança</h1>
        <p>Acompanhe os alertas do seu sistema de segurança.</p>
      </header>

    <section className="alertas-card">
      <h2 className="alertas-title">Alertas recentes</h2>

      {carregando ? (
      <p>Carregando alerta...</p>
      ) : erro ? (
      <p>{erro}</p>
      ) : alertas.length === 0 ? (
      <div className="alerta-vazio">
       <p>Nenhum alerta encontrado.</p>
      </div>
      ) : (
      (() => {
      const alerta = alertas[0];

      return (
        <div className="alertas-lista">
          <article className="alerta-item" key={alerta.id}>
            <span className="alerta-icone">🔔</span>

            <div className="alerta-conteudo">
              <h3>Alerta de Demonstração</h3>

              <p>
                Este é um alerta demonstrativo do sistema
                SmartHome Secure IoT, utilizado para apresentar
                o funcionamento da tela de alertas.
              </p>

              <span className="alerta-tipo">Segurança</span>

              <small>{formatarData(alerta.dataHora)}</small>

              <div className="alerta-acoes">
                <span
                  className={`alerta-status ${
                    alerta.lido ? "lido" : "nao-lido"
                  }`}
                >
                  {alerta.lido ? "Lido" : "Não lido"}
                </span>

                <button
                  type="button"
                  className="alerta-botao"
                  onClick={() =>
                    alterarLeitura(alerta.id, alerta.lido)
                  }
                  disabled={atualizando === alerta.id}
                >
                  {atualizando === alerta.id
                    ? "⏳ Atualizando..."
                    : alerta.lido
                    ? "Marcar como não lido"
                    : "Marcar como lido"}
                 </button>
               </div>
             </div>
           </article>
         </div>
       );
       })()
        )}
    </section>

      <button
        type="button"
        className="back-button mobile-back-button"
        onClick={onVoltar}
      >
        ← Voltar
      </button>
    </div>
  );
}

export default Alertas;