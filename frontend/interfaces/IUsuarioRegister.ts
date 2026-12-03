import { IUsuario } from "./IUsuario";

export interface IUsuarioRegister extends Omit<IUsuario, 'id'> {
  password: string;
}