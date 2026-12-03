'use server'

import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { IAssistantResponse } from "@/interfaces/IAssistantResponse";

export async function sendRequest(request: IAssistanceQuery, token: string): Promise<IAssistantResponse> {
  if (request.rag) {
    return sendRagRequest(request, token);
  } else {
    return sendChatRequest(request, token);
  }
}

async function sendChatRequest(request: IAssistanceQuery, token: string): Promise<IAssistantResponse> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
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

async function sendRagRequest(request: IAssistanceQuery, token: string): Promise<IAssistantResponse> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/chat/rag`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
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