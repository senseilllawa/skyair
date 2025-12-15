export type AuthResponce = {
  accessToken: string;
  refreshToken: string;
};

export type LoginCredential = {
  email: string;
  password: string;
};

export type RegisterCredential = {
  username: string;
  email: string;
  password: string;
};
