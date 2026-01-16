import { useState } from "react";
import { login } from "../services/api";
import "../styles/login.css";

interface LoginProps {
  onCadastrarClick: () => void;
  onLoginSuccess: () => void;
}

export default function Login({ onCadastrarClick, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    try {
      const token = await login(email, senha);
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      onLoginSuccess();
    } catch {
      setErro("Email ou senha inválidos");
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit">Entrar</button>

        <button
          type="button"
          className="cadastrar-button"
          onClick={onCadastrarClick}
        >
          Cadastrar-se
        </button>

        {erro && <p className="error-message">{erro}</p>}
      </form>
    </div>
  );
}
