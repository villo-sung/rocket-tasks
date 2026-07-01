<template>
  <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
    <div class="flex items-center gap-4">
      <rocket class="ml-4 size-8 text-purple-500" />

      <span v-if="isAuthenticated" class="font-medium text-gray-700 dark:text-white">
        Hello, {{ username }}
      </span>

      <menu-item v-if="isAuthenticated" title="Tasks" redirect-to="/" />

      <menu-item v-if="!isAuthenticated" title="Login" redirect-to="/login" />

      <menu-item v-if="!isAuthenticated" title="Register" redirect-to="/register" />

      <button @click="handleLogout" v-if="isAuthenticated" class="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 bg-transparent border border-gray-200 dark:border-gray-700 cursor-pointer transition-all duration-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-purple-500 dark:hover:text-purple-400">
        Logout
      </button>

      <button class="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 bg-transparent border border-gray-200 dark:border-gray-700 cursor-pointer transition-all duration-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-purple-500 dark:hover:text-purple-400" @click="toggleTheme">
        {{ isDark ? 'Light' : 'Dark' }}
      </button>
    </div>
  </header>
</template>

<script>
  import MenuItem from './menu-item.vue';
  import { useTheme } from '../composables/use-theme';
  import { useAuthStore } from '../store/auth-store.ts';
  import { Rocket } from 'lucide-vue-next';
  import { computed } from 'vue';

  export default {
    name: 'NavBar',
    components: {
      MenuItem,
      Rocket
    },
    setup() {
      const { isDark, toggleTheme } = useTheme()
      const authStore = useAuthStore()

      const isAuthenticated = computed(() => authStore.isAuthenticated)
      const username = computed(() => authStore.username)

      const handleLogout = () => {
        authStore.logout()
      }

      return {
        isDark,
        toggleTheme,
        isAuthenticated,
        username,
        handleLogout
      }
    }
  }
</script>
