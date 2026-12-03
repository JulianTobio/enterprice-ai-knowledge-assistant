import { IUsuario } from "@/interfaces/IUsuario";
import { IUsuarioRegister } from "@/interfaces/IUsuarioRegister";
import { loguinUser, getMeInfo, registerUser } from "@/services/accountService";
import { useState } from "react";

export const useLoginUser = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<string | null>(null);
  const [ error, setError ] = useState<string | null>(null);

  const login = async (form: FormData) => {
    setIsLoading(true);

    try {
      const response = await loguinUser(form);

      setData(response);
      setIsLoading(false);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Loguin error")
      }
      
      setIsLoading(false);
    }
  }

  return { login, isLoading, data, error }
}

export const useGetMe = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IUsuario | null>(null);
  const [ error, setError ] = useState<string | null>(null);

  const getMe = async (token: string) => {
    setIsLoading(true);

    try {
      const response = await getMeInfo(token);

      setData(response);
      setIsLoading(false);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Loguin error")
      }
      
      setIsLoading(false);
    }
  }

  return { getMe, isLoading, data, error }
}

export const useRegisterUser = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IUsuario | null>(null);
  const [ error, setError ] = useState<string | null>(null);

  const register = async (user: IUsuarioRegister) => {
    setIsLoading(true);

    try {
      const response = await registerUser(user);

      setData(response);
      setIsLoading(false);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Registration error")
      }

      setIsLoading(false);
    }
  }

  return { register, isLoading, data, error }
}