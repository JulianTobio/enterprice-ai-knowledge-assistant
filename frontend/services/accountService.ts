'use server'

import { IUsuario } from "@/interfaces/IUsuario";
import { IUsuarioRegister } from "@/interfaces/IUsuarioRegister";

export async function loguinUser(form: FormData): Promise<string> {
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/token`, {
    method: 'POST',
    body: form
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  const data = await response.json();

  return data.access_token
}

export async function getMeInfo(token: string): Promise<IUsuario> {
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/users/me`, {
    method: 'GET',
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail);
  }

  const data = await response.json();

  return data
}

export async function registerUser(user: IUsuarioRegister): Promise<IUsuario> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/register`, {
    method: 'POST',
    body: JSON.stringify(user),
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  const data = await response.json();
  return data;
}