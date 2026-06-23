<template>
  <router-link 
    :to="redirectTo" 
    class="px-6 py-3 text-purple-500 dark:text-purple-400 font-medium rounded-lg border border-transparent transition-all duration-200 hover:bg-purple-500 dark:hover:bg-purple-600 hover:text-white hover:no-underline hover:border-purple-500 dark:hover:border-purple-400"
    active-class="bg-purple-500 dark:bg-purple-600 !text-white border-purple-500 dark:border-purple-400"
  >
    {{ title }}
  </router-link>
</template>

<script>
export default {
  name: 'MenuItem',
  props: {
    title: {
      type: String,
      required: true,
    },
    redirectTo: {
      type: String,
      required: true,
    },
  },
}
</script>
