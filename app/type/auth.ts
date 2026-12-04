export interface UserDetails {
  userId: string | number;
  username: string;
  email: string;
  roleName: string;

  organizationId?: string;
  organizationName?: string;

  permissions?: Record<string, boolean>;
}

export interface AuthToken {
  access_token: string;
  refresh_token?: string;
  token_type: string;
  expires_in: number;
  expires_at?: number;
  userDetails: UserDetails;
}

export interface LoginResponse {
  statusCode: number | string;
  statusMessage: string;
  data: AuthToken;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RefreshPayload {
  refresh_token: string;
}

export interface RefreshResponse {
  statusCode: number | string;
  statusMessage: string;

  data: {
    access_token: string;
    refresh_token?: string;
    token_type?: string;
    expires_in?: number;
    expires_at?: number;
  };
}