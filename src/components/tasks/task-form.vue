<template>
  <form
    @submit.passive="handleSubmit"
    :class="[
      'bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700'
    ]"
  >
    <div class="flex gap-4">
      <input 
        v-model="taskTitle"
        type="text" 
        placeholder="Enter task title" 
        required 
        :class="[
          'flex-1 px-4 py-3 border border-gray-300 dark:border-gray-700',
          'rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
          'focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors'
        ]"
      />

      <button 
        type="submit"
        :disabled="isLoading"
        :class="[
          'px-6 py-3 bg-purple-500 text-white hover:bg-purple-600',
          'font-medium rounded-lg transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'flex items-center gap-2'
        ]"
      >
        <Plus class="size-5" />

        Add Task
      </button>
    </div>
  </form>
</template>

<script>
import { Plus } from 'lucide-vue-next';
import { ref } from 'vue';

  export default {
    name: "TaskForm",
    components: {
      Plus
    },
    props: {
      isLoading: {
        type: Boolean,
        default: false
      }
    },
    emits: ['submit'],
    setup(props, { emit }) {
      const taskTitle = ref('');

      const handleSubmit = () => {
        if (taskTitle.value.trim() === '') {
          return;
        }

        emit('submit', { title: taskTitle.value });
        taskTitle.value = '';
      };

      return {
        taskTitle,
        handleSubmit
      };
    }
  };
</script>