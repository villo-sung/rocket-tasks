import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { authService, type AuthRequest } from "../services/auth-service";
import { storage } from "../utils/storage";
import { isAuthError } from "../lib/axios";

interface User {
  id: string
  username: string
}

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()

  const user = ref<User | null>(null)
  const token = ref(storage.get('token'))
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)
  const currentUser = computed(() => user.value)
  const isLoading = computed(() => loading.value)
  const hasAnyError = computed(() => error.value)
  const username = computed(() => user.value?.username || '')

  const login = async (credentials: AuthRequest) => {
    loading.value = true
    error.value = null

    try {
      const response = await authService.login(credentials)
      token.value = response.token

      user.value = {
        id: response.userId,
        username: response.username
      }

      storage.set('user', JSON.stringify(user.value))
      storage.set('token', response.token)

      router.push('/')

      return response
    } catch (err: any) {
      if (isAuthError(err)) {
        error.value = err.message
        throw err
      }

      error.value = err.response?.data?.message || 'Erro ao fazer login'
      console.error(error.value)
    } finally {
      loading.value = false
    }
  }

  const register = async (credentials: AuthRequest) => {
    loading.value = true
    error.value = null

    try {
      const response = await authService.register(credentials)
      token.value = response.token

      user.value = {
        id: response.userId,
        username: response.username
      }

      storage.set('user', JSON.stringify(user.value))
      storage.set('token', response.token)

      router.push('/')

      return response
    } catch (err: any) {
      if (isAuthError(err)) {
        error.value = err.message
        throw err
      }

      error.value = err.response?.data?.message || 'Erro ao fazer login'
      console.error(error.value)
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    error.value = null

    storage.remove('token')
    storage.remove('user')
    router.push('/login')
  }

  const checkAuth = () => {
    const savedToken = storage.get('token')
    const savedUser = storage.get('user')

    if (savedToken && savedUser) {
      token.value = savedToken
      user.value = JSON.parse(savedUser)
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    currentUser,
    isLoading,
    hasAnyError,
    username,
    login,
    register,
    checkAuth,
    logout
  }
})