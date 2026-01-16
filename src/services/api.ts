const BASE_URL = "http://localhost:8080";

type Admin = {
  id: number;
  nome: string;
  email: string;
};

export async function login(email: string, senha: string): Promise<string> {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, senha }),
  });

  if (!response.ok) {
    throw new Error("Erro no login");
  }

  return response.text(); 
}

export async function cadastrarAdmin(
  nome: string,
  email: string,
  senha: string
): Promise<void> {
  const response = await fetch(`${BASE_URL}/admins`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nome, email, senha }),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar administrador");
  }
}

export async function buscarAdminPorEmail(
  email: string,
  token: string
): Promise<Admin> {
  const response = await fetch(`${BASE_URL}/admins/email?email=${email}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar admin");
  }

  return response.json();
}

export async function criarEvento(
  nome: string,
  data: string,
  localizacao: string,
  imagem: string,
  adminId: number,
  token: string
): Promise<void> {
  const response = await fetch(`${BASE_URL}/eventos?adminId=${adminId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ nome, data, localizacao, imagem }),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar evento");
  }
}

export async function atualizarEvento(
  id: number,
  data: string,
  localizacao: string,
  token: string
): Promise<void> {
  const response = await fetch(`${BASE_URL}/eventos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ data, localizacao }),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar evento");
  }
}

export async function deletarEvento(id: number, token: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/eventos/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao deletar evento");
  }
}

export async function listarEventos(token: string, adminId: number) {
  const response = await fetch(
    `${BASE_URL}/eventos/admin/${adminId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar eventos");
  }

  return response.json();
}
