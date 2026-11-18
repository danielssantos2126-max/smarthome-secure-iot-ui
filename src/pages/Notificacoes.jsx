import { useEffect, useState } from "react";
import { notificacaoService } from "../services/notificacaoService";

function Notificacoes({ onVoltar, onAtualizarContador }) {
  const [notificacoes, setNotificacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [excluindo, setExcluindo] = useState(null);
  const [atualizando, setAtualizando] = useState(null);

  useEffect(() => {
    async function carregarNotificacoes() {
      try {
        const dados = await notificacaoService.listar();

        const dadosOrdenados = [...dados].sort(
          (a, b) => new Date(b.dataHora) - new Date(a.dataHora)
        );

        setNotificacoes(dadosOrdenados);
      } catch (error) {
        console.error("Erro ao carregar notificações:", error);
        setErro("Não foi possível carregar as notificações.");
      } finally {
        setCarregando(false);
      }
    }

    carregarNotificacoes();
  }, []);

  async function alterarLeitura(id, lidaAtual) {
   if (atualizando === id) return;

   try {
    setAtualizando(id);

    const resposta = await notificacaoService.alterarLeitura(
      id,
      !lidaAtual
    );

    setNotificacoes((listaAtual) =>
      listaAtual.map((notificacao) =>
        notificacao.id === id ? resposta : notificacao
      )
    );

    await onAtualizarContador();

   } catch (error) {
    console.error("Erro ao atualizar notificação:", error);
    alert("Não foi possível atualizar o status da notificação.");
   } finally {
    setAtualizando(null);
   }
  }

  async function excluirNotificacao(id) {
  const confirmar = window.confirm(
    "Tem certeza de que deseja excluir esta notificação?"
  );

  if (!confirmar) return;

  try {
    setExcluindo(id);

    await notificacaoService.excluir(id);

    setNotificacoes((listaAtual) =>
      listaAtual.filter((notificacao) => notificacao.id !== id)
    );

    await onAtualizarContador();

    window.alert(
      "A notificação foi excluída com sucesso!"
    );

  } catch (error) {
    console.error("Erro ao excluir notificação:", error);

    window.alert(
      "Não foi possível excluir esta notificação. Tente novamente."
    );
  } finally {
    setExcluindo(null);
  }
}

  return (
    <main className="notificacoes-page">
      <header className="notificacoes-header">
        <div>
          <h1>Notificações</h1>
          <p>Confira as notificações da sua residência</p>
        </div>
      </header>

      <section className="notificacoes-card">
        <div className="notificacoes-title">
          <span>🔔</span>
          <div>
            <h2>Notificações recentes</h2>
            <p>Acompanhe as atualizações do sistema.</p>
          </div>
        </div>

        {carregando ? (
          <p>Carregando notificações...</p>
        ) : erro ? (
          <p>{erro}</p>
        ) : notificacoes.length === 0 ? (
          <div className="notificacoes-vazio">
            <div className="notificacoes-vazio-icone">📭</div>
            <h3>Nenhuma notificação disponível</h3>
            <p>Quando houver notificações, elas aparecerão aqui.</p>
          </div>
        ) : (
          <div className="notificacoes-lista">
            {notificacoes.map((notificacao) => (
              <article className="notificacao-item" key={notificacao.id}>
                <div className="notificacao-icone">🔔</div>

                <div className="notificacao-conteudo">
                  <h3>{notificacao.titulo}</h3>
                  <p>{notificacao.descricao}</p>
                  <span>{notificacao.tipo}</span>

                  <div className="notificacao-footer">
                    <small>
                      {new Date(notificacao.dataHora).toLocaleString("pt-BR")}
                    </small>

                    <button
                      type="button"
                      className="excluir-button"
                      onClick={() => excluirNotificacao(notificacao.id)}
                      disabled={excluindo === notificacao.id}
                      title="Excluir notificação"
                      aria-label="Excluir notificação"
                    >
                      {excluindo === notificacao.id ? "⏳" : "🗑️"}
                    </button>
                  </div>

                  <strong
                    className={`notificacao-status ${
                      notificacao.lida ? "lida" : "nao-lida"
                    }`}
                  >
                    {notificacao.lida ? "Lida" : "Não lida"}
                  </strong>

                  <button
                   type="button"
                   className="notificacao-botao"
                   onClick={() =>
                    alterarLeitura(notificacao.id, notificacao.lida)
                   }
                    disabled={atualizando === notificacao.id}
                      >
                     {atualizando === notificacao.id
                    ? "⏳ Atualizando..."
                    : notificacao.lida
                    ? "Marcar como não lida"
                   : "Marcar como lida"}
                  </button>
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

export default Notificacoes;