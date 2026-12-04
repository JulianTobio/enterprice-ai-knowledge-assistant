import { IRagDocument } from "@/interfaces/IRagDocument";
import { useState } from "react";
import { loadFiles, downloadFile, uploadFile } from "@/services/fileServices";

export const useLoadDocuments = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IRagDocument []| null>(null);

  const loadDocuments = async () => {
    setIsLoading(true);

    const response = await loadFiles();

    setData(response);
    setIsLoading(false);
  }

  return { loadDocuments, isLoading, data }
}

export const useDownloadDocument = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<Blob | null>(null);

  const downloadDocument = async (id: number) => {
    setIsLoading(true);

    const response = await downloadFile(id);

    setData(response);
    setIsLoading(false);
  }

  return { downloadDocument, isLoading, data }
}

export const useUploadDocument = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IRagDocument | null>(null);

  const uploadDocument = async (files: FileList) => {
    setIsLoading(true);

    const response = await uploadFile(files);

    setData(response);
    setIsLoading(false);
  }

  return { uploadDocument, isLoading, data }
}