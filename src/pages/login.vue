<template>
  <div :class="[
    'min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900',
    'py-12 px-4 sm:px-6 lg:px-8'
  ]">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <div class="flex justify-center items-center gap-2 mb-6">
          <Rocket class="size-8 text-purple-500" />

          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Rocket Tasks</h1>
        </div>

        <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Access your account</h2>

        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Or
          <router-link 
            to="/register" 
            :class="[
              'font-medium text-purple-500 hover:text-purple-900',
              'dark:text-purple-400 dark:hover:text-purple-300 transition-colors'
              ]"
          >
            Create a new account
          </router-link>
        </p>
      </div>

      <form class="mt-8 space-y-6">
        <div class="space-y-4">
          <div>
            <label for="username" class="sr-only">Username</label>

            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User class="size-5 text-gray-400" />
              </div>

              <input 
                id="username" 
                name="username"
                type="text"
                v-model="form.username"
                required 
                placeholder="Enter your username"
                :class="[
                  'block w-full pl-10 pr-3 py-3 border border-gray-300',
                  'dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400',
                  'text-gray-900 dark:text-white rounded-lg bg-white dark:bg-gray-800',
                  'focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors'
                ]"
              />
            </div>
          </div>
          
          <div>
            <label for="password" class="sr-only">Password</label>

            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock class="size-5 text-gray-400" />
              </div>

              <input 
                id="password" 
                name="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="form.password"
                required 
                placeholder="Enter your password"
                :class="[
                  'block w-full pl-10 pr-3 py-3 border border-gray-300',
                  'dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400',
                  'text-gray-900 dark:text-white rounded-lg bg-white dark:bg-gray-800',
                  'focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors'
                ]"
              />

              <button 
                type="button"
                @click="togglePasswordVisibility" 
                :class="[
                  'absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400',
                  'focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors'
                ]"
              >
                <Eye v-if="showPassword" class="size-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />

                <EyeOff v-else class="size-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
              </button>
            </div>
          </div>

          <button type="button" @click="handleSubmit" :class="[
            'group relative w-full flex justify-center py-3 px-4 border',
            'border-transparent text-sm font-medium rounded-lg text-white',
            'bg-purple-500 hover:bg-purple-600 focus:outline-none',
            'focus:ring-2 focus:ring-offset-2 focus:ring-purple-500',
            'disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          ]">
            <LogIn class="size-5 mr-2" />

            Login
          </button>
        </div>
      </form>

      <div v-if="authStore?.hasAnyError" class="bg-red-300 p-4 rounded-lg">
        <p class="text-red-600 text-sm font-bold">
          {{ authStore?.error }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { Eye, EyeOff, Rocket, Lock, User, LogIn } from 'lucide-vue-next';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth-store';

export default {
  name: 'Login',
  components: {
    Eye,
    EyeOff,
    Rocket,
    Lock,
    User,
    LogIn
  },
  setup() {
    const router = useRouter()
    const loading = ref(false)
    const showPassword = ref(false)
    const authStore = useAuthStore()

    const form = ref({
      username: '',
      password: ''
    })

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    const handleSubmit = async () => {
      loading.value = true

      try {
        await authStore.login(form.value)
      } catch (error) {
        console.log(error)
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      showPassword,
      form,
      togglePasswordVisibility,
      authStore,
      handleSubmit
    }
  }
}
</script>
