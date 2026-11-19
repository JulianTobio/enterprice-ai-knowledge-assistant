import { useState } from "react";
import { IAssistanceResponse } from "@/interfaces/IAssistantResponse";
import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { sendRequest as serviceSendRequest } from "@/services/chatService";

export const useSendRequest = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IAssistanceResponse | null>(null);
  const [ request, setRequest ] = useState<IAssistanceQuery | null>(null);

  const sendRequest = async (query: IAssistanceQuery) => {
    setRequest(query);
    setIsLoading(true);

    const response = await serviceSendRequest(query);

    setIsLoading(false);
    setData(response);
  }

  return { request, sendRequest, isLoading, data };
}