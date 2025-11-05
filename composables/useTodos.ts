export type TodoStatus = 'todo' | 'in-progress' | 'done'

export interface Todo {
  id: number
  text: string
  status: TodoStatus
  createdAt: Date
}

export const useTodos = () => {
  const todos = useState<Todo[]>('todos', () => [])

  const addTodo = (text: string, status: TodoStatus = 'todo') => {
    if (!text.trim()) return

    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      status,
      createdAt: new Date()
    }

    todos.value.push(newTodo)
  }

  const removeTodo = (id: number) => {
    todos.value = todos.value.filter(todo => todo.id !== id)
  }

  const updateTodoStatus = (id: number, status: TodoStatus) => {
    const todo = todos.value.find(todo => todo.id === id)
    if (todo) {
      todo.status = status
    }
  }

  const clearDone = () => {
    todos.value = todos.value.filter(todo => todo.status !== 'done')
  }

  const todosByStatus = computed(() => {
    return {
      todo: todos.value.filter(todo => todo.status === 'todo'),
      'in-progress': todos.value.filter(todo => todo.status === 'in-progress'),
      done: todos.value.filter(todo => todo.status === 'done')
    }
  })

  const counts = computed(() => {
    return {
      todo: todos.value.filter(todo => todo.status === 'todo').length,
      'in-progress': todos.value.filter(todo => todo.status === 'in-progress').length,
      done: todos.value.filter(todo => todo.status === 'done').length
    }
  })

  return {
    todos,
    todosByStatus,
    counts,
    addTodo,
    removeTodo,
    updateTodoStatus,
    clearDone
  }
}
