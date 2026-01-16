import { useState } from "react";
import Login from "./pages/login";
import Register from "./pages/Register";
import Eventos from "./pages/eventos";
import "./App.css";

function App() {
  const [logado, setLogado] = useState<boolean>(
    !!localStorage.getItem("token")
  );
  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  function logout() {
    localStorage.removeItem("token");
    setLogado(false);
  }

  function handleLoginSuccess() {
    setLogado(true);
    setMostrarCadastro(false);
  }

  function handleCadastroSuccess() {
    setMostrarCadastro(false);
  }

  return (
    <>
      {logado ? (
        <>
          <button onClick={logout} className="btn-sair">Sair</button>
          <Eventos />
        </>
      ) : mostrarCadastro ? (
        <Register
          onVoltarClick={() => setMostrarCadastro(false)}
          onCadastroSuccess={handleCadastroSuccess}
        />
      ) : (
        <Login
          onCadastrarClick={() => setMostrarCadastro(true)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}

export default App;
