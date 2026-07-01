import { defineStore } from "pinia"
import { tasksService, type Task } from "../services/tasks-service"
import { computed, ref } from "vue"

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const error = ref<string | null>(null)
  const isLoading = ref<boolean>(false)
  const editingTaskId = ref<number | null>(null)
  const draggedTaskId = ref<number | null>(null)
  const dragOverTarget = ref<string | null>(null)

  const pendingTasks = computed(() => tasks.value.filter(task => !task.done))

  const completedTasks = computed(() => tasks.value.filter(task => task.done))

  const toggleTask = async (id: number, done: boolean) => {
    const task = tasks.value.find(task => task.id === id)
    
    if (!task) return

    try {
      await tasksService.update(id, { done })
      task.done = done
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }
      error.value = axiosError.response?.data?.message || "Failed to update task"
    }
  }

  const setEditingTask = (task: Task | null) => {
    editingTaskId.value = null

    if (task) {
      editingTaskId.value = task.id
    }
  }

  const loadTasks = async () => {
    isLoading.value = true
    error.value = null

    try {
      tasks.value = await tasksService.getAll()
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }

      error.value = axiosError.response?.data?.message || "Failed to load tasks"
    } finally {
      isLoading.value = false
    }
  }

  const createTask = async (title: string) => {
    if (!title.trim()) {
      error.value = "Task title cannot be empty"
      return
    }

    isLoading.value = true
    error.value = null

    try {
      await tasksService.create({ title, done: false })

      tasks.value = await tasksService.getAll() // Refresh the task list after creating a new task
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }

      error.value = axiosError.response?.data?.message || "Failed to create task"
    } finally {
      isLoading.value = false
    }
  }

  const updateTask = async (id: number, title: string, done: boolean) => {
    if (!title.trim()) {
      error.value = "Task title cannot be empty"
      return
    }

    isLoading.value = true
    error.value = null

    try {
      await tasksService.update(id, { title, done })

      tasks.value = await tasksService.getAll() // Refresh the task list after updating a task
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }

      error.value = axiosError.response?.data?.message || "Failed to update task"
    } finally {
      isLoading.value = false
    }
  }

  const deleteTask = async (id: number) => {
    isLoading.value = true
    error.value = null

    try {
      await tasksService.delete(id)

      tasks.value = await tasksService.getAll() // Refresh the task list after deleting a task
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }

      error.value = axiosError.response?.data?.message || "Failed to delete task"
    } finally {
      isLoading.value = false
    }
  }

  const setDraggedTask = (task: Task) => {
    draggedTaskId.value = task.id
  }

  const clearDraggedTask = () => {
    draggedTaskId.value = null
    dragOverTarget.value = null
  }

  const setDragOverTarget = (target: string | null) => {
    dragOverTarget.value = target
  }

  const handleDrop = async (taskId: number, targetDone: boolean) => {
    const task = tasks.value.find(task => task.id === taskId)

    if (!task || task.done === targetDone) {
      clearDraggedTask()
    }

    try {
      await toggleTask(taskId, targetDone)
    } catch (err) {
      const axiosError = err as { response?: { data?: { message?: string } } }
      error.value = axiosError.response?.data?.message || "Failed to update task"
    } finally {
      clearDraggedTask()
    }
  }

  return {
    tasks,
    error,
    isLoading,
    editingTaskId,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
    pendingTasks,
    completedTasks,
    setEditingTask,
    draggedTaskId,
    dragOverTarget,
    setDraggedTask,
    clearDraggedTask,
    setDragOverTarget,
    handleDrop
  }
})