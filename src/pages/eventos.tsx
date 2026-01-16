import { useEffect, useState } from "react";
import {
  listarEventos,
  criarEvento,
  atualizarEvento,
  deletarEvento,
  buscarAdminPorEmail,
} from "../services/api";
import "../styles/eventos.css";

type Evento = {
  id: number;
  nome: string;
  data: string;
  localizacao: string;
  imagem: string;
};

export default function Eventos() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [adminId, setAdminId] = useState<number | null>(null);
  const [carregando, setCarregando] = useState(true);

  
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [imagem, setImagem] = useState("");

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const email = localStorage.getItem("email");
      if (email) {
        const admin = await buscarAdminPorEmail(email, token);
        setAdminId(admin.id);
      }

      const lista = await listarEventos(token);
      setEventos(lista);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setCarregando(false);
    }
  }

  function abrirModalAdicionar() {
    setEditandoId(null);
    setNome("");
    setData("");
    setLocalizacao("");
    setImagem("");
    setMostrarModal(true);
  }

  function abrirModalEditar(evento: Evento) {
    setEditandoId(evento.id);
    setNome(evento.nome);
    
    const dataFormatada = evento.data.split("T")[0];
    setData(dataFormatada);
    setLocalizacao(evento.localizacao);
    setImagem(evento.imagem);
    setMostrarModal(true);
  }

  function fecharModal() {
    setMostrarModal(false);
    setEditandoId(null);
    setNome("");
    setData("");
    setLocalizacao("");
    setImagem("");
  }

  async function salvarEvento(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token || !adminId) {
      alert("Erro: Admin não encontrado");
      return;
    }

    try {
      if (editandoId) {
        
        await atualizarEvento(editandoId, data, localizacao, token);
        alert("Evento atualizado com sucesso!");
      } else {
        
        await criarEvento(nome, data, localizacao, imagem, adminId, token);
        alert("Evento criado com sucesso!");
      }
      fecharModal();
      carregarDados();
    } catch (error) {
      alert("Erro ao salvar evento");
      console.error(error);
    }
  }

  async function excluirEvento(id: number) {
    if (!confirm("Tem certeza que deseja excluir este evento?")) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await deletarEvento(id, token);
      alert("Evento excluído com sucesso!");
      carregarDados();
    } catch (error) {
      alert("Erro ao excluir evento");
      console.error(error);
    }
  }

  if (carregando) {
    return <div className="eventos-container">Carregando...</div>;
  }

  return (
    <div className="eventos-container">
      <div className="eventos-header">
        <h1>Eventos</h1>
        <button onClick={abrirModalAdicionar} className="btn-adicionar">
          + Adicionar Evento
        </button>
      </div>

      <div className="eventos-grid">
        {eventos.length === 0 ? (
          <p>Nenhum evento cadastrado ainda.</p>
        ) : (
          eventos.map((evento) => (
            <div key={evento.id} className="evento-card">
              <img
                src={evento.imagem || "https://via.placeholder.com/300"}
                alt={evento.nome}
                className="evento-imagem"
              />
              <div className="evento-info">
                <h3>{evento.nome}</h3>
                <p>
                  <strong>Data:</strong>{" "}
                  {new Date(evento.data + "T00:00:00").toLocaleDateString(
                    "pt-BR"
                  )}
                </p>
                <p>
                  <strong>Localização:</strong> {evento.localizacao}
                </p>
              </div>
              <div className="evento-acoes">
                <button
                  onClick={() => abrirModalEditar(evento)}
                  className="btn-editar"
                >
                  Editar
                </button>
                <button
                  onClick={() => excluirEvento(evento.id)}
                  className="btn-excluir"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editandoId ? "Editar Evento" : "Adicionar Evento"}</h2>
            <form onSubmit={salvarEvento}>
              {!editandoId && (
                <>
                  <input
                    type="text"
                    placeholder="Nome do Evento"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                  <input
                    type="url"
                    placeholder="URL da Imagem"
                    value={imagem}
                    onChange={(e) => setImagem(e.target.value)}
                    required
                  />
                </>
              )}
              <input
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Localização"
                value={localizacao}
                onChange={(e) => setLocalizacao(e.target.value)}
                required
              />
              <div className="modal-botoes">
                <button type="submit" className="btn-salvar">
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={fecharModal}
                  className="btn-cancelar"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
