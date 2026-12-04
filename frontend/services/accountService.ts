'use server'

import { IUsuario } from "@/interfaces/IUsuario";
import { IUsuarioRegister } from "@/interfaces/IUsuarioRegister";
import { apiFetch } from "@/lib/apiFetch";
import { cookies } from "next/headers";
import { jwtDecode } from 'jwt-decode';
import { IUsuarioAutenticado } from "@/interfaces/IUsuarioAutenticado";
import { IAuthTokens } from "@/interfaces/IAuthTokens";

export async function loguinUser(form: FormData): Promise<void> {
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/token`, {
    method: 'POST',
    body: form
  });

  if (!response.ok) {
    const error = await response.json();
    throw Error(error.message)
  }

  const data: IAuthTokens = await response.json();
  
  const cookieStore = await cookies();

  cookieStore.set(
    "accessToken",
    data.access_token,
    {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/"
    }
  );

  cookieStore.set(
    "refreshToken",
    data.refresh_token,
    {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
    }
  );

  return;
}

export async function refreshToken(): Promise<string | null> {

  const cookieStore = await cookies();

  const refreshToken = cookieStore.get("refreshToken")?.value;
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/refresh`, {
    method: 'POST',
    headers: {
      "Authorization": `Bearer ${refreshToken}`,
    }
  });

  if (!response.ok) {
    return null;
  }

  const data: IAuthTokens = await response.json();

  cookieStore.set(
    "accessToken",
    data.access_token,
    {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/"
    }
  );

  cookieStore.set(
    "refreshToken",
    data.refresh_token,
    {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
    }
  );

  return data.access_token;
}

export async function getMeInfo(): Promise<IUsuarioAutenticado | null> {
  const response = await apiFetch('accounts/users/me', {
    method: 'GET',
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();

  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;
  if (token) {
    const decoded: any = jwtDecode(token);
    data.isAdmin = decoded.roles.includes('admin');
  }

  return data
}

export async function registerUser(user: IUsuarioRegister): Promise<IUsuario> {
  
  const response = await apiFetch('accounts/register', {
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

export async function logoutUser(): Promise<void> {
  const cookieStore = await cookies();

  const refreshToken = cookieStore.get("refreshToken")?.value;
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/accounts/logout`, {
    method: 'POST',
    headers: {
      "Authorization": `Bearer ${refreshToken}`,
    }
  });

  if (!response.ok) {
    return;
  }
  
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");

  return;
}