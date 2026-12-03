'use server'

import { IRagDocument } from "@/interfaces/IRagDocument";

export async function loadFiles(): Promise<IRagDocument []> {
  const response = await fetch(`${process.env.CHAT_API_URL}/api/files/`, {
    method: 'GET'
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  return data.files;
}

export async function uploadFile(files: FileList, token: string): Promise<IRagDocument> {
  
  if (files.length === 0) {
    throw new Error(`Theres no file to upload.`);
  }
  
  const formData = new FormData();
  formData.append('file', files[0]);
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/files/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  return data;
}

export async function downloadFile(file_id: number, token: string): Promise<Blob> {
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/files/download?file_id=${file_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return new Blob([arrayBuffer], { type: 'application/pdf' });
}