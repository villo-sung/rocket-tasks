<template>
  <div>
    <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">{{ title }}</h2>

    <ul 
      v-if="tasks.length > 0" 
      class="space-y-3 min-h-25"
      :data-drop-zone="dropZone"
      @dragover.prevent="handleDragOver"
      @drop.prevent="handleDrop"
      @dragleave="handleDragLeave"
    >
      <li v-for="task in tasks" :key="task.id">
        <TaskItem :task="task" />
      </li>
    </ul>

    <div v-else class="text-center py-8">
      <p class="text-gray-600 dark:text-gray-400">No tasks available.</p>
    </div>
  </div>
</template>

<script>
  import { computed } from 'vue';
  import TaskItem from './task-item.vue';

  export default {
    name: "TaskList",
    components: {
      TaskItem
    },
    props: {
      title: {
        type: String,
        required: true
      },
      tasks: {
        type: Array,
        required: true
      },
      dropZone: {
        type: String,
        required: true
      }
    },
    setup(props) {
      const tasksStore = useTasksStore();

      const handleDragOver = () => {
        tasksStore.setDragOverTarget(props.dropZone);
      };

      const handleDrop = (event) => {
        event.preventDefault();
        
        const taskId = parseInt(event.dataTransfer.getData('text/plain'));
        const targetDone = props.dropZone === 'completed';

        tasksStore.handleDrop(taskId, targetDone);
      };

      const handleDragLeave = () => {
        tasksStore.setDragOverTarget(null);
      };

      return {
        dropZone,
        handleDragOver,
        handleDrop,
        handleDragLeave
      };
    }
  }
</script>