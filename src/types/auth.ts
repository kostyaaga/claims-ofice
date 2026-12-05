export type LoginCredentials = {
  email: string;
  password: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
};

export type LoginResponse = {
  access_token: string;
  token_type?: 'bearer';
  expires_in: number;
  user: User;
};

export type AuthSession = {
  access_token: string;
  user: User;
};
