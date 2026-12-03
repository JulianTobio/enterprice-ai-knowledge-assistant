import { useState } from "react";
import { IAssistantResponse } from "@/interfaces/IAssistantResponse";
import { IAssistanceQuery } from "@/interfaces/IAssistanceQuery";
import { sendRequest as serviceSendRequest } from "@/services/chatService";
import { useAuth } from "@/context/authContext";

export const useSendRequest = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IAssistantResponse | null>(null);
  const [ request, setRequest ] = useState<IAssistanceQuery | null>(null);
  const { token } = useAuth();

  const sendRequest = async (query: IAssistanceQuery) => {
    setRequest(query);
    setIsLoading(true);

    const response = await serviceSendRequest(query, token ?? "");

    setIsLoading(false);
    setData(response);
  }

  return { request, sendRequest, isLoading, data };
}