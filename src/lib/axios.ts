import { create, type AxiosResponse } from 'axios';
import { router } from '../router';
import { AxiosError } from 'axios';
import { storage } from '../utils/storage';

export interface AuthError extends Error {
  isAuthError: boolean
  response?: AxiosResponse<AuthError>
}

export function isAuthError(error: any): error is AuthError {
  return error !== null && typeof error === 'object' && error.isAuthError === true;
}

export const api = create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10_000
})

api.interceptors.request.use(
  (config) => {
    const token = storage.get('token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    return response
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      storage.remove('token')
      storage.remove('user')

      const authError = new Error('Invalid credentials') as AuthError
      authError.response = error.response as AxiosResponse<AuthError>
      authError.isAuthError = true

      router.push('/login')

      return Promise.reject(authError)
    }

    return Promise.reject(error)
  }
)