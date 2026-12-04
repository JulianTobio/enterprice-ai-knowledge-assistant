'use server'

import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { IAssistantResponse } from "@/interfaces/IAssistantResponse";
import { apiFetch } from "@/lib/apiFetch";

export async function sendRequest(request: IAssistanceQuery): Promise<IAssistantResponse> {
  if (request.rag) {
    return sendRagRequest(request);
  } else {
    return sendChatRequest(request);
  }
}

async function sendChatRequest(request: IAssistanceQuery): Promise<IAssistantResponse> {
  
  const response = await apiFetch(`${process.env.CHAT_API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: request.conntent
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  return {
    content: data.message,
    references: []
  };
}

async function sendRagRequest(request: IAssistanceQuery): Promise<IAssistantResponse> {
  
  const response = await apiFetch(`${process.env.CHAT_API_URL}/api/chat/rag`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: request.conntent
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  return {
    content: data.message,
    references: data.sources
  };
}