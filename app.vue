<template>
  <div class="app">
    <div class="container">
      <h1 class="title">ToDoアプリ</h1>

      <div class="add-todo">
        <input
          v-model="newTodoText"
          @keyup.enter="handleAddTodo"
          type="text"
          placeholder="新しいタスクを入力..."
          class="todo-input"
        />
        <button @click="handleAddTodo" class="add-btn">
          追加
        </button>
      </div>

      <div class="filters">
        <button
          v-for="filterOption in ['all', 'active', 'completed']"
          :key="filterOption"
          @click="filter = filterOption as any"
          :class="{ active: filter === filterOption }"
          class="filter-btn"
        >
          {{ filterLabels[filterOption] }}
        </button>
      </div>

      <div class="todo-list-container">
        <ul v-if="filteredTodos.length > 0" class="todo-list">
          <TodoItem
            v-for="todo in filteredTodos"
            :key="todo.id"
            :todo="todo"
            @toggle="toggleTodo"
            @remove="removeTodo"
          />
        </ul>
        <p v-else class="empty-message">
          {{ emptyMessage }}
        </p>
      </div>

      <div class="stats">
        <span class="stat-item">
          残り: <strong>{{ remainingCount }}</strong>
        </span>
        <span class="stat-item">
          完了: <strong>{{ completedCount }}</strong>
        </span>
        <button
          v-if="completedCount > 0"
          @click="clearCompleted"
          class="clear-btn"
        >
          完了済みを削除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  filter,
  filteredTodos,
  remainingCount,
  completedCount,
  addTodo,
  removeTodo,
  toggleTodo,
  clearCompleted
} = useTodos()

const newTodoText = ref('')

const filterLabels: Record<string, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了済み'
}

const emptyMessage = computed(() => {
  if (filter.value === 'active') {
    return '未完了のタスクがありません'
  } else if (filter.value === 'completed') {
    return '完了済みのタスクがありません'
  }
  return 'タスクがありません。上から追加してください。'
})

const handleAddTodo = () => {
  if (newTodoText.value.trim()) {
    addTodo(newTodoText.value)
    newTodoText.value = ''
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}
</style>

<style scoped>
.app {
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  width: 100%;
  max-width: 600px;
}

.title {
  text-align: center;
  color: #667eea;
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.add-todo {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.todo-input {
  flex: 1;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.3s ease;
}

.todo-input:focus {
  border-color: #667eea;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
}

.add-btn:hover {
  background: #5568d3;
}

.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: 2px solid transparent;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  background: #e0e0e0;
}

.filter-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.todo-list-container {
  min-height: 200px;
  margin-bottom: 1.5rem;
}

.todo-list {
  list-style: none;
}

.empty-message {
  text-align: center;
  color: #999;
  padding: 3rem 1rem;
  font-size: 1.1rem;
}

.stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
  flex-wrap: wrap;
  gap: 1rem;
}

.stat-item {
  color: #666;
  font-size: 0.95rem;
}

.stat-item strong {
  color: #667eea;
  font-size: 1.1rem;
}

.clear-btn {
  padding: 0.5rem 1rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.clear-btn:hover {
  background: #ee5a5a;
}
</style>
