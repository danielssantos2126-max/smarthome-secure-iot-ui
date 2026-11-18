import { useState } from "react";
import { dispositivoService } from "../services/dispositivoService";

function DetalhesDispositivo({ dispositivo, onVoltar }) {

  const [dispositivoAtual, setDispositivoAtual] = useState(dispositivo);
  const [processando, setProcessando] = useState(false);


  const alternarDispositivo = async () => {
  if (!dispositivoAtual || processando) return;

  try {
    setProcessando(true);

    const dispositivoAtualizado = await dispositivoService.alternar(
      dispositivoAtual.id
    );

    setDispositivoAtual(dispositivoAtualizado);
  } catch (erro) {
    console.error("Erro ao alternar dispositivo:", erro);
    alert("Não foi possível alterar o dispositivo. Tente novamente.");
  } finally {
    setProcessando(false);
  }
};

  return (
    <main className="detalhes-page">

      <header className="detalhes-header">

        <div>
          <h1>Detalhes do Dispositivo</h1>
          <p>Informações do dispositivo da sua residência</p>
        </div>

      </header>

      <section className="detalhes-card">

        <div
  className={`detalhes-icon ${
    dispositivoAtual?.tipo === "Lâmpada"
      ? "detalhes-lampada"
      : dispositivoAtual?.tipo === "Camera"
      ? "detalhes-camera"
      : dispositivoAtual?.tipo === "Sensor"
      ? "detalhes-sensor"
      : dispositivoAtual?.tipo === "Fechadura"
      ? "detalhes-fechadura"
      : ""
  }`}
>
  {dispositivoAtual?.tipo === "Lâmpada" && "💡"}
  {dispositivoAtual?.tipo === "Fechadura" && "🔒"}
  {dispositivoAtual?.tipo === "Camera" && "📹"}
  {dispositivoAtual?.tipo === "Sensor" && "🚨"}
</div>

        <h2>
          {dispositivoAtual?.nome || "Dispositivo"}
        </h2>

        <p className="detalhes-tipo">
          {dispositivoAtual?.tipo || "Tipo não informado"}
        </p>

        <div className="detalhes-info">

          <div className="info-item">
            <span>ID</span>

            <strong>
              {dispositivoAtual?.id || "-"}
            </strong>
          </div>

          <div className="info-item">
            <span>Status</span>

            <strong>
              {dispositivoAtual
                ? dispositivoAtual.ligado
                  ? "🟢 Ligado"
                  : "⚪ Desligado"
                : "-"}
            </strong>
          </div>

        </div>

        <button 
         type="button" 
         className="controle-button" 
         onClick={alternarDispositivo} 
         disabled={!dispositivoAtual || processando} > 
         {processando ? "⏳ Processando..." : 
         dispositivoAtual?.ligado ? 
         "🔴 Desligar dispositivo" : 
         "🟢 Ligar dispositivo"} 
        </button>

      </section>


    <button
      type="button"
      className="back-button mobile-back-button"
      onClick={onVoltar}
     > ← Voltar
    </button>

    </main>
  );
}

export default DetalhesDispositivo;