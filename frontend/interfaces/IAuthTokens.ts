export interface IAuthTokens {
  access_token: string;
  access_token_expires_in: number;
  token_type: string;
  refresh_token_expires_in: number;
  refresh_token: string;
}