import { useState } from "react";
import { cadastrarAdmin } from "../services/api";
import "../styles/register.css";

interface RegisterProps {
  onVoltarClick: () => void;
  onCadastroSuccess: () => void;
}

export default function Register({
  onVoltarClick,
  onCadastroSuccess,
}: RegisterProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSucesso(false);

    
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem");
      return;
    }

    if (senha.length < 3) {
      setErro("A senha deve ter pelo menos 3 caracteres");
      return;
    }

    try {
      await cadastrarAdmin(nome, email, senha);
      setSucesso(true);
      
      setNome("");
      setEmail("");
      setSenha("");
      setConfirmarSenha("");
      
      
      setTimeout(() => {
        onCadastroSuccess();
      }, 2000);
    } catch {
      setErro("Erro ao cadastrar administrador. Tente novamente.");
    }
  }

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleCadastro}>
        <h2>Cadastro de Administrador</h2>

        <input
          type="text"
          placeholder="Nome do Administrador"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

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

        <input
          type="password"
          placeholder="Confirmar Senha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          required
        />

        <button type="submit">Cadastrar</button>

        <button
          type="button"
          className="voltar-button"
          onClick={onVoltarClick}
        >
          Voltar para Login
        </button>

        {erro && <p className="error-message">{erro}</p>}
        {sucesso && (
          <p className="success-message">
            Cadastro realizado com sucesso! Redirecionando...
          </p>
        )}
      </form>
    </div>
  );
}
