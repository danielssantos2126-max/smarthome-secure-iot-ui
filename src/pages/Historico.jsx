import { useEffect, useState } from "react";
import { historicoService } from "../services/historicoService";

function Historico({ onVoltar }) {
  const [atividades, setAtividades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [excluindo, setExcluindo] = useState(null);

  useEffect(() => {
    async function buscarHistorico() {
      try {
        setCarregando(true);
        setErro("");

        const dados = await historicoService.listar();
        setAtividades(dados);
      } catch (error) {
        console.error("Erro ao buscar histórico:", error);
        setErro(
          "Não foi possível carregar o histórico. Verifique sua conexão com a API."
        );
      } finally {
        setCarregando(false);
      }
    }

    buscarHistorico();
  }, []);

  async function excluirAtividade(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir esta atividade do histórico?"
    );

    if (!confirmar) return;

    try {
      setExcluindo(id);

      await historicoService.excluir(id);

      setAtividades((listaAtual) =>
        listaAtual.filter((atividade) => atividade.id !== id)
      );

      window.alert(
        "A atividade do histórico foi excluída com sucesso!"
      );

    } catch (error) {
      console.error("Erro ao excluir atividade:", error);

      window.alert(
        "Não foi possível excluir esta atividade. Tente novamente."
      );
    } finally {
      setExcluindo(null);
    }
  }

  function formatarData(dataHora) {
    return new Date(dataHora).toLocaleString("pt-BR");
  }

  return (
    <main className="historico-page">

      <header className="historico-header">
        <div>
          <h1>Histórico</h1>
          <p>Registro das atividades da sua residência</p>
        </div>
      </header>

      <section className="historico-card">

        <div className="historico-title">
          <span>📜</span>
          <div>
            <h2>Atividades recentes</h2>
            <p>Acompanhe os eventos registrados pelo sistema.</p>
          </div>
        </div>

        {carregando && (
          <div className="historico-vazio">
            <span>🕐</span>
            <h3>Carregando histórico...</h3>
          </div>
        )}

        {!carregando && erro && (
          <div className="historico-vazio">
            <span>⚠️</span>
            <h3>Erro ao carregar histórico</h3>
            <p>{erro}</p>
          </div>
        )}

        {!carregando && !erro && atividades.length === 0 && (
          <div className="historico-vazio">
            <span>🕐</span>
            <h3>Nenhuma atividade registrada</h3>
            <p>
              Quando houver movimentações ou eventos de segurança,
              eles aparecerão aqui.
            </p>
          </div>
        )}

        {!carregando && !erro && atividades.length > 0 && (
          <div className="historico-lista">
            {atividades
              .slice()
              .sort(
                (a, b) =>
                  new Date(b.dataHora) - new Date(a.dataHora)
              )
              .map((atividade) => (
                <article className="historico-item" key={atividade.id}>
                  <span>🔔</span>

                  <div className="historico-item-info">
                    <h3>{atividade.dispositivo}</h3>
                    <p>Dispositivo {atividade.acao.toLowerCase()}</p>

                    <div className="historico-item-footer">
                      <small>{formatarData(atividade.dataHora)}</small>

                      <button
                        type="button"
                        className="excluir-button"
                        onClick={() => excluirAtividade(atividade.id)}
                        disabled={excluindo === atividade.id}
                        title="Excluir atividade"
                        aria-label="Excluir atividade"
                      >
                        {excluindo === atividade.id ? "⏳" : "🗑️"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        )}

      </section>

      <button
        type="button"
        className="back-button mobile-back-button"
        onClick={onVoltar}
      >
        ← Voltar
      </button>

    </main>
  );
}

export default Historico;