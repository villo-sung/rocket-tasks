<template>
  <div
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="clearDraggedTask"
    :class="[
      'bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700',
      'flex items-center gap-4 transition-all',
      draggedTaskId === task.id ? 'opacity-50' : 'hover:shadow-md',
      task.done ? 'opacity-60' : ''
    ]"
  >
    <label class="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        :checked="task.done"
        class="sr-only"
        @change="handleToggleTask"
      />

      <div :class="[
        'size-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center',
        task.done 
          ? 'bg-purple-500 border-purple-500 dark:bg-purple-600 dark:border-purple-600' 
          : 'bg-transparent border-gray-300 dark:border-gray-600',
        'peer-focus:ring-2 peer-focus:ring-purple-500 peer-focus:ring-offset-2 dark:peer-focus:ring-offset-gray-800'
      ]">
        <svg 
          v-if="task.done" 
          class="size-4 text-white" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="3" 
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
    </label>
    
    <div class="flex-1">
      <input v-if="isEditing" 
        v-model="editingTitle" 
        @blur="cancelEditing" 
        @keyup.enter="saveTaskEditing" 
        :class="[
          'w-full px-3 py-2 border border-gray-300 dark:border-gray-700',
          'rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white',
          'focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500',
        ]">

      <p 
        v-else
        @dblclick="editingTask"
        :class="[
          'cursor-pointer select-none',
          task.done
            ? 'line-through text-gray-500 dark:text-gray-300'
            : 'text-gray-900 dark:text-white',
        ]"
      >{{ task.title }}</p>
    </div>

    <div class="flex gap-2">
      <button
        v-if="!isEditing"
        @click="editingTask"
        :class="[
          'p-2 bg-gray-100 dark:bg-gray-700 text-purple-500 hover:bg-purple-400',
          'dark:hover:bg-purple-900/30 rounded transition-colors'
        ]"
      >
        <Edit class="size-5" />
      </button>

      <button
        v-if="!isEditing"
        @click="handleDeleteTask"
        :class="[
          'p-2 bg-gray-100 dark:bg-gray-700 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30',
          'rounded transition-colors'
        ]"
      >
        <Trash class="size-5" />
      </button>
    </div>
  </div>
</template>

<script>
  import { ref, computed } from 'vue';
import { useTasksStore } from '../../store/tasks-store';
import { Edit, Trash } from 'lucide-vue-next';

  export default {
    name: "TaskItem",
    components: {
      Edit,
      Trash
    },
    props: {
      task: {
        type: Object,
        required: true
      }
    },
    emits: ['toggle'],
    setup(props, { emit }) {
      const editingTitle = ref(props.task.title);
      const tasksStore = useTasksStore();

      const editingTask = () => {
        tasksStore.setEditingTask(props.task);
      }

      const cancelEditing = () => {
        editingTitle.value = props.task.title;
        tasksStore.setEditingTask(null);
      }

      const saveTaskEditing = async () => {
        if (editingTitle.value.trim() === '') {
          cancelEditing();
          return;
        }

        try {
          await tasksStore.updateTask(props.task.id, { title: editingTitle.value });
          tasksStore.setEditingTask(null);
        } catch (error) {
          console.error('Error updating task:', error);
        }
      }

      const isEditing = computed(() => {
        return tasksStore.editingTaskId === props.task.id;
      });

      const handleToggleTask = async (taskId, done) => {
            try {
                await tasksStore.toggleTask(taskId, done)
            } catch (error) {
                console.error('Error toggling task:', error)
            }
        }

      const handleDeleteTask = async (taskId) => {
        try {
          const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#8257e6',
            cancelButtonColor: '#737380',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel'
          });

          if (result.isConfirmed) {
              await tasksStore.deleteTask(taskId);

              Swal.fire({
                title: 'Deleted!',
                text: 'Your task has been deleted.',
                icon: 'success',
              });
          }
        } catch (error) {
          console.error('Error deleting task:', error);
          
          Swal.fire({
            title: 'Error!',
            text: 'There was an error deleting the task.',
            icon: 'error',
          });
        }
      }

      const handleDragStart = (event) => {
        tasksStore.setDraggedTask(props.task.id);
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', props.task.id.toString());
      }

      const draggedTaskId = tasksStore.draggedTaskId;

      const clearDraggedTask = () => {
        tasksStore.clearDraggedTask();
      }

      return {
        handleToggleTask,
        editingTask,
        isEditing,
        editingTitle,
        cancelEditing,
        saveTaskEditing,
        handleDragStart,
        handleDeleteTask,
        draggedTaskId,
        clearDraggedTask
      };
    }
  }
</script>