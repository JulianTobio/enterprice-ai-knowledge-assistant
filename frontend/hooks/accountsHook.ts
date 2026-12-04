import { IUsuario } from "@/interfaces/IUsuario";
import { IUsuarioAutenticado } from "@/interfaces/IUsuarioAutenticado";
import { IUsuarioRegister } from "@/interfaces/IUsuarioRegister";
import { loguinUser, getMeInfo, registerUser, logoutUser } from "@/services/accountService";
import { useState } from "react";

export const useLoginUser = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ logedIn, setLoggedIn ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  const login = async (form: FormData) => {
    setIsLoading(true);

    try {
      await loguinUser(form);
      setLoggedIn(true);
      setIsLoading(false);
    } catch (error) {
      setLoggedIn(false);

      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Loguin error")
      }
      
      setIsLoading(false);
    }
  }

  return { login, logedIn, isLoading, error }
}

export const useGetMe = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ data, setData ] = useState<IUsuarioAutenticado | null>(null);
  const [ error, setError ] = useState<string | null>(null);

  const getMe = async () => {
    setIsLoading(true);
    
    const usuario = await getMeInfo();
    if (usuario) {
      setData(usuario);
      setIsLoading(false);
    } else {
      setError('No se pudo cargar el usuario.');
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

export const useLogoutUser = () => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  const logout = async () => {
    setIsLoading(true);

    try {
      await logoutUser();
      setIsLoading(false);
    } catch (error) {
      setError('Error al cerrar sesion');
      setIsLoading(false);
    }
  }

  return { logout, isLoading, error }
}