<template>
    <div :class="[
        'min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900',
        'py-12 px-4 sm:px-6 lg:px-8'
    ]">
        <div class="w-full max-w-md space-y-8">
            <div class="text-center">   
                <div class="flex justify-center items-center gap-2 mb-6">
                    <Rocket class="size-8 text-purple-500" />

                    <h1 class="text-3xl font-bold text-gray-900 dark:text-white">RocketTasks</h1>
                </div>

                <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Create your account</h2>

                <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Or
                    <router-link 
                        to="/login" 
                        :class="[
                            'font-medium text-purple-500 hover:text-purple-900',
                            'dark:text-purple-400 dark:hover:text-purple-300',
                            'transition-colors'
                        ]"
                    >
                        Log in
                    </router-link>
                </p>
            </div>

            <form 
                @submit.prevent="handleSubmit"
                class="mt-8 space-y-6"
            >
                <div class="space-y-4">
                    <div>
                        <label for="username" class="block text-sm font-medium text-gray-900 dark:text-gray-100">
                            Username
                        </label>

                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-3 z-10">
                                <User class="size-5 text-gray-400" />
                            </div>

                            <input
                                id="username"
                                name="username"
                                v-model="form.username"
                                type="text"
                                placeholder="Enter your username"
                                required
                                :class="[
                                    'relative block w-full pl-10 pr-3 py-3 border border-gray-300',
                                    'dark:border-gray-700',
                                    'placeholder-gray-500 dark:placeholder-gray-400',
                                    'text-gray-900 dark:text-white rounded-lg bg-white dark:bg-gray-800',
                                    'focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors'
                                ]"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label for="password" class="block text-sm font-medium text-gray-900 dark:text-gray-100">
                            Password
                        </label>

                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-3 z-10">
                                <Lock class="size-5 text-gray-400" />
                            </div>

                            <input
                                id="password"
                                name="password"
                                v-model="form.password"
                                type="password"
                                placeholder="Enter your password"
                                required
                                :class="[
                                    'relative block w-full pl-10 pr-3 py-3 border border-gray-300',
                                    'dark:border-gray-700',
                                    'placeholder-gray-500 dark:placeholder-gray-400',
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
                        <UserPlus class="size-5 mr-2" />

                        Register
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
import { Eye, EyeOff, Lock, Rocket, User, UserPlus } from 'lucide-vue-next';
import { ref } from 'vue';
import { useAuthStore } from '../store/auth-store';
import { useRouter } from 'vue-router';

export default {
    name: 'Register',
    components: {
        Eye,
        EyeOff,
        Lock,
        Rocket,
        User,
        UserPlus
    },
    setup() {
        const authStore = useAuthStore()
        const router = useRouter()

        const loading = ref(false)
        const showPassword = ref(false)

        const form = ref({
            username: '',
            password: ''
        })

        const togglePasswordVisibility = () => {
            showPassword.value = !showPassword.value

            const passwordInput = document.getElementById('password')

            if (passwordInput) {
                passwordInput.type = showPassword.value ? 'text' : 'password'
            }
        }

        const handleSubmit = async () => {
            await authStore.register(form.value)
        }

        return {
            authStore,
            showPassword,
            form,
            togglePasswordVisibility,
            handleSubmit
        }
    }
}
</script>
