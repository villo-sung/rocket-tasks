<template>
    <div class="max-w-4xl mx-auto space-y-6">
        <div class="flex items-center justify-between">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
        </div>

        <TaskForm :is-loading="tasksStore.isLoading" @submit="handleCreateTask" />

        <div v-if="tasksStore.error" class="bg-red-300 text-red-600 text-center font-semibold rounded-lg p-4">
            <p>{{ tasksStore.error }}</p>
        </div>

        <div v-if="tasksStore.isLoading"  class="text-center py-8">
            <p class="text-gray-600 dark:text-gray-400">Loading tasks...</p>
        </div>

        <div v-else-if="tasksStore.tasks.length === 0" class="text-center py-8">
            <p class="text-gray-600 dark:text-gray-400">No tasks available.</p>
        </div>

        <div v-else class="space-y-8">
            <TaskList
                title="Pending Tasks"
                :tasks="tasksStore.pendingTasks"
            />

            <TaskList
                title="Completed Tasks"
                :tasks="tasksStore.completedTasks"
            />
        </div>
    </div>
</template>

<script>
import { onMounted } from 'vue';
import TaskForm from '../components/tasks/task-form.vue'
import { useTasksStore } from '../store/tasks-store.ts';
import TaskList from '../components/tasks/task-list.vue';

  export default {
    name: "Tasks",
    components: {
        TaskForm,
        TaskList
    },
    setup() {
        const tasksStore = useTasksStore()

        const handleCreateTask = async (task) => {
            try {
                await tasksStore.createTask(task)
            } catch (error) {
                console.error('Error creating task:', error)
            }
        }

        onMounted(() => {
            tasksStore.loadTasks()
        })

        return {
            tasksStore,
            handleCreateTask,
        }
    }
  }
</script>
