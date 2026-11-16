'use server'

import { IRagDocument } from "@/interfaces/IRagDocument";

export async function loadDocuments(): Promise<IRagDocument []> {
  const response = await fetch(`${process.env.CHAT_API_URL}/api/files/`, {
    method: 'GET'
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  return data.files;
}

export async function uploadDocument(files: FileList): Promise<IRagDocument> {
  
  if (files.length === 0) {
    throw new Error(`Theres no file to upload.`);
  }
  
  const formData = new FormData();
  formData.append('file', files[0]);
  
  const response = await fetch(`${process.env.CHAT_API_URL}/api/files/upload`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  
  return data;
}