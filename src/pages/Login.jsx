import { useState } from "react";
import logo from "../assets/logo.png";
import { usuarioService } from "../services/usuarioService";

function Login({ onCadastro, onEntrar }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();

    setErro("");

    if (!email.trim() || !senha) {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setIsSubmitting(true);

    try {
      const resposta = await usuarioService.login(email, senha);

      if (resposta) {
        onEntrar();
      } else {
        setErro("E-mail ou senha incorretos.");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setErro("E-mail ou senha incorretos.");
      } else {
        setErro(
          "Não foi possível realizar o login. Verifique a conexão com o servidor."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-logo">
          <img
            src={logo}
            alt="Logo SmartHome Secure"
            className="logo"
          />

          <h1>SmartHome Secure</h1>
          <p>Segurança Autônoma da sua Casa</p>
        </div>

        <div className="login-header">
          <h2>Bem-vindo!</h2>
          <p>Entre na sua conta para continuar.</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>

            <input
              type="email"
              id="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>

            <input
              type="password"
              id="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <div className="forgot-password">
            <button type="button">
              Esqueceu sua senha?
            </button>
          </div>

          {erro && (
            <p role="alert" className="login-error">
              {erro}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="register-link">
          <span>Não possui uma conta?</span>

          <button type="button" onClick={onCadastro}>
            Cadastre-se
          </button>
        </div>
      </section>
    </main>
  );
}

export default Login;