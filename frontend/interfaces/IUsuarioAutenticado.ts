import { IUsuario } from "./IUsuario";

export interface IUsuarioAutenticado extends IUsuario {
  isAdmin: boolean;
}