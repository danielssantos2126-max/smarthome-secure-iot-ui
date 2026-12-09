import { useState, useEffect } from "react";
import "./App.css";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import MenuPrincipal from "./pages/MenuPrincipal";
import Monitoramento from "./pages/Monitoramento";
import Historico from "./pages/Historico";
import DetalhesDispositivo from "./pages/DetalhesDispositivo";
import Alertas from "./pages/Alertas";
import Notificacoes from "./pages/Notificacoes";

import { dispositivoService } from "./services/dispositivoService";
import { notificacaoService } from "./services/notificacaoService";

function App() {
  const [tela, setTela] = useState("login");
  const [dispositivoSelecionado, setDispositivoSelecionado] = useState(null);
  const [segurancaAtiva, setSegurancaAtiva] = useState(true);
  const [quantidadeNaoLidas, setQuantidadeNaoLidas] = useState(0);

  async function atualizarContadorNotificacoes() {
    try {
      const notificacoes = await notificacaoService.listar();

      const quantidade = notificacoes.filter(
        (notificacao) => notificacao.lida === false
      ).length;

      setQuantidadeNaoLidas(quantidade);
    } catch (erro) {
      console.error("Erro ao atualizar contador:", erro);
    }
  }

  useEffect(() => {
    async function carregarEstadoSeguranca() {
      try {
        const dispositivos = await dispositivoService.listar();

        const dispositivosSeguranca = dispositivos.filter(
          (dispositivo) =>
            dispositivo.tipo === "Sensor" ||
            dispositivo.tipo === "Camera"
        );

        const todosAtivos =
          dispositivosSeguranca.length > 0 &&
          dispositivosSeguranca.every(
            (dispositivo) => dispositivo.ligado
          );

        setSegurancaAtiva(todosAtivos);
      } catch (erro) {
        console.error("Erro ao consultar estado da segurança:", erro);
      }
    }

    carregarEstadoSeguranca();
  }, []);

  useEffect(() => {
    if (tela === "menu" || tela === "notificacoes") {
      atualizarContadorNotificacoes();
    }
  }, [tela]);

  return (
    <>
      {tela === "login" && (
        <Login
          onCadastro={() => setTela("cadastro")}
          onEntrar={() => setTela("menu")}
        />
      )}

      {tela === "cadastro" && (
        <Cadastro
          onLogin={() => setTela("login")}
        />
      )}

      {tela === "menu" && (
        <MenuPrincipal
          onMonitoramento={() => setTela("monitoramento")}
          onHistorico={() => setTela("historico")}
          onDetalhes={() => setTela("monitoramento")}
          segurancaAtiva={segurancaAtiva}
          onAlertas={() => setTela("alertas")}
          onNotificacoes={() => setTela("notificacoes")}
          quantidadeNaoLidas={quantidadeNaoLidas}
        />
      )}

      {tela === "monitoramento" && (
        <Monitoramento
          onVoltar={() => setTela("menu")}
          onDetalhes={(dispositivo) => {
            setDispositivoSelecionado(dispositivo);
            setTela("detalhes");
          }}
          segurancaAtiva={segurancaAtiva}
          setSegurancaAtiva={setSegurancaAtiva}
        />
      )}

      {tela === "historico" && (
        <Historico
          onVoltar={() => setTela("menu")}
        />
      )}

      {tela === "detalhes" && (
        <DetalhesDispositivo
          dispositivo={dispositivoSelecionado}
          onVoltar={() => setTela("monitoramento")}
        />
      )}

      {tela === "alertas" && (
        <Alertas
          onVoltar={() => setTela("menu")}
        />
      )}

      {tela === "notificacoes" && (
      <Notificacoes
       onVoltar={() => setTela("menu")}
       onAtualizarContador={atualizarContadorNotificacoes}
      />
      )}    
  </>
  );
}

export default App;