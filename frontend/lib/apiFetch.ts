'use server'

import { cookies } from "next/headers";
import { refreshToken } from "@/services/accountService";

const baseApiUrl = `${process.env.CHAT_API_URL}/api/`;

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {

  const cookieStore = await cookies();

  const token = cookieStore.get("accessToken")?.value;

  const headers = new Headers(
    options.headers
  );

  if (token) {
    headers.set(
      "Authorization",
      `Bearer ${token}`
    );
  }

  let response = await fetch(`${baseApiUrl}${endpoint}`, {
    ...options,
    headers,
  });
  
  if (response.status !== 401) {
    return response;
  }

  const newToken = await refreshToken();

  if (newToken) {
    headers.set(
      "Authorization",
      `Bearer ${newToken}`
    );
  }

  response = await fetch(`${baseApiUrl}${endpoint}`, {
    ...options,
    headers,
  });

  return response;
}