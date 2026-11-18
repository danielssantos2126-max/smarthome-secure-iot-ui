import { useState } from "react";
import logo from "../assets/logo.png";
import { usuarioService } from "../services/usuarioService";

function Cadastro({ onLogin }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    if (
      !nome.trim() ||
      !email.trim() ||
      !telefone.trim() ||
      !senha ||
      !confirmarSenha
    ) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setIsSubmitting(true);

    try {
      await usuarioService.cadastrar({
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim(),
        senha,
      });

      alert("Conta criada com sucesso!");

      onLogin();
    } catch (error) {
      if (error.response?.status === 409) {
        setErro("Este e-mail já está cadastrado.");
      } else {
        setErro(
          "Não foi possível criar a conta. Verifique a conexão com o servidor."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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
        </div>

        <div className="login-header">
          <h2>Criar conta</h2>
          <p>Cadastre-se para utilizar o SmartHome Secure.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome completo</label>

            <input
              type="text"
              id="name"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail</label>

            <input
              type="email"
              id="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Telefone</label>

            <input
              type="tel"
              id="phone"
              placeholder="Digite seu telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              autoComplete="tel"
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
              onChange={(e) => setSenha(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirmar senha
            </label>

            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirme sua senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              autoComplete="new-password"
              required
            />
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
            {isSubmitting ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <div className="register-link">
          <span>Já possui uma conta?</span>

          <button type="button" onClick={onLogin}>
            Entrar
          </button>
        </div>
      </section>
    </main>
  );
}

export default Cadastro;