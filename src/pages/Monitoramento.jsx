import { useEffect, useState } from "react";
import DispositivoCard from "../components/DispositivoCard";
import { dispositivoService } from "../services/dispositivoService";

function Monitoramento({
  onVoltar,
  onDetalhes,
  segurancaAtiva,
  setSegurancaAtiva,
}) {
  const [dispositivos, setDispositivos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [alterandoSeguranca, setAlterandoSeguranca] = useState(false);

  useEffect(() => {
    async function buscarDispositivos() {
      try {
        setCarregando(true);
        setErro("");

        const dados = await dispositivoService.listar();

      setDispositivos(dados);

      // Identificar câmeras e sensores
      const dispositivosSeguranca = dados.filter(
      (dispositivo) =>
     dispositivo.tipo === "Sensor" ||
     dispositivo.tipo === "Camera"
    );

     // Verificar se todos estão ativados
     const todosAtivos =
     dispositivosSeguranca.length > 0 &&
     dispositivosSeguranca.every((dispositivo) => dispositivo.ligado);

setSegurancaAtiva(todosAtivos);    
      } catch (erro) {
        console.error("Erro ao buscar dispositivos:", erro);
        setErro(
          "Não foi possível carregar os dispositivos. Verifique se a API está funcionando."
        );
      } finally {
        setCarregando(false);
      }
    }

    buscarDispositivos();
  }, []);

  async function alternarSeguranca() {
    try {
      setAlterandoSeguranca(true);
      setErro("");

      const novoEstado = !segurancaAtiva;

      const atualizados = await dispositivoService.definirSeguranca(novoEstado);

      setDispositivos((anteriores) =>
        anteriores.map((dispositivo) => {
          const atualizado = atualizados.find(
            (item) => item.id === dispositivo.id
          );

          return atualizado || dispositivo;
        })
      );

      setSegurancaAtiva(novoEstado);
    } catch (erro) {
      console.error("Erro ao alterar sistema de segurança:", erro);
      setErro(
        "Não foi possível alterar o sistema de segurança. Verifique a conexão com a API."
      );
    } finally {
      setAlterandoSeguranca(false);
    }
  }

  return (
    <main className="monitor-page">
      <header className="monitor-header">
        <div>
          <h1>Monitoramento</h1>
          <p>Residência principal</p>
        </div>
      </header>

      {/* Sistema de segurança */}
      <section className="monitor-status">
        <div className="monitor-status-icon">🛡️</div>

        <div className="monitor-status-content">
          <h2>
            {segurancaAtiva ? "Sistema protegido" : "Sistema desativado"}
          </h2>

          <p>
            {segurancaAtiva
              ? "Câmeras e sensores de movimento estão ativados."
              : "Câmeras e sensores de movimento estão desativados."}
          </p>
        </div>

        <span className={segurancaAtiva ? "status-active" : "status-inactive"}>
          {segurancaAtiva ? "Ativado" : "Desativado"}
        </span>
      </section>

      {/* Dispositivos */}
      <section className="monitor-devices">
        <div className="dispositivos-grid">
          {carregando && <p>Carregando dispositivos...</p>}

          {!carregando && erro && <p role="alert">{erro}</p>}

          {!carregando && !erro && dispositivos.length === 0 && (
            <p>Nenhum dispositivo encontrado.</p>
          )}

          {!carregando &&
            !erro &&
            dispositivos.map((dispositivo) => (
              <DispositivoCard
                key={dispositivo.id}
                dispositivo={dispositivo}
                onDetalhes={onDetalhes}
              />
            ))}
        </div>
      </section>

      {/* Controle de segurança */}
      <section className="security-control">
        <div>
          <h2>Controle de segurança</h2>
          <p>Ative ou desative o sistema de segurança.</p>
        </div>

        <div className="security-toggle-area">
          <div className="security-toggle-text">
            <strong>Sistema de segurança</strong>

            <span
              className={
                segurancaAtiva
                  ? "toggle-text-active"
                  : "toggle-text-inactive"
              }
            >
              {alterandoSeguranca
                ? "Alterando..."
                : segurancaAtiva
                  ? "Ativado"
                  : "Desativado"}
            </span>
          </div>

          <button
            type="button"
            className={
              segurancaAtiva ? "security-toggle active" : "security-toggle"
            }
            onClick={alternarSeguranca}
            disabled={alterandoSeguranca}
            aria-label="Ativar ou desativar sistema de segurança"
            aria-pressed={segurancaAtiva}
          >
            <span className="security-toggle-circle"></span>
          </button>
        </div>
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

export default Monitoramento;