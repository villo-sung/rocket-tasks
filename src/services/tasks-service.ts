import { api } from "../lib/axios"

export interface Task {
  id: number
  title: string
  done: boolean
}

export interface TaskRequest {
  title: string
  done: boolean
}

export const tasksService = {
  async getAll() {
    const response = await api.get<Task[]>('/tasks')

    return response.data
  },

  async create(task: TaskRequest) {
    const response = await api.post<Task>('/tasks', task)

    return response.data
  },

  async update(taskId: number, task: Partial<TaskRequest>) {
    const response = await api.put<Task>(`/tasks/${taskId}`, task)

    return response.data
  },

  async delete(taskId: number) {
    await api.delete(`/tasks/${taskId}`)
  }
}