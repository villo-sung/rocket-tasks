import { api } from "../lib/axios"

export interface AuthRequest {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
  userId: string
  username: string
}

export const authService = {
  async login(credentials: AuthRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials)

    return response.data
  },

  async register(credentials: AuthRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', credentials)

    return response.data
  }
}