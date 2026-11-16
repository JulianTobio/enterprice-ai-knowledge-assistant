'use server'

import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { IAssistanceResponse } from "@/interfaces/IAssistanceResponse";

export async function sendRequest(request: IAssistanceQuery): Promise<IAssistanceResponse> {
  if (request.rag) {
    return sendRagRequest(request);
  } else {
    return sendChatRequest(request);
  }
}

async function fakeRequest(request: IAssistanceQuery): Promise<IAssistanceResponse> {
  return new Promise<IAssistanceResponse>(async (resolve, _reject) => {
    setTimeout(() => {
      resolve({
        content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.`,
        references: ['Loren Ipsum.pdf']
      });
    }, 5000);
  });
}

async function sendChatRequest(request: IAssistanceQuery): Promise<IAssistanceResponse> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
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

async function sendRagRequest(request: IAssistanceQuery): Promise<IAssistanceResponse> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/chat/rag`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: request.conntent
    })
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: { message: string, sources: [{ file: string }] } = await response.json();
  
  return {
    content: data.message,
    references: data.sources.map(source => source.file)
  };
}