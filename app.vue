<template>
  <div class="app">
    <div class="container">
      <h1 class="title">タスクボード</h1>

      <div class="add-todo">
        <input
          v-model="newTodoText"
          @keyup.enter="handleAddTodo"
          type="text"
          placeholder="新しいタスクを入力..."
          class="todo-input"
        />
        <button @click="handleAddTodo" class="add-btn">
          タスク追加
        </button>
      </div>

      <div class="board">
        <BoardColumn
          title="未着手"
          :todos="todosByStatus.todo"
          @update-status="updateTodoStatus"
          @remove="removeTodo"
        />
        <BoardColumn
          title="進行中"
          :todos="todosByStatus['in-progress']"
          @update-status="updateTodoStatus"
          @remove="removeTodo"
        />
        <BoardColumn
          title="完了"
          :todos="todosByStatus.done"
          @update-status="updateTodoStatus"
          @remove="removeTodo"
        />
      </div>

      <div class="stats">
        <span class="stat-item">
          未着手: <strong>{{ counts.todo }}</strong>
        </span>
        <span class="stat-item">
          進行中: <strong>{{ counts['in-progress'] }}</strong>
        </span>
        <span class="stat-item">
          完了: <strong>{{ counts.done }}</strong>
        </span>
        <button
          v-if="counts.done > 0"
          @click="clearDone"
          class="clear-btn"
        >
          完了済みを削除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TodoStatus } from '~/composables/useTodos'

const {
  todosByStatus,
  counts,
  addTodo,
  removeTodo,
  updateTodoStatus,
  clearDone
} = useTodos()

const newTodoText = ref('')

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
}

.container {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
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
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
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
  white-space: nowrap;
}

.add-btn:hover {
  background: #5568d3;
}

.board {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.stats {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
  flex-wrap: wrap;
  gap: 1.5rem;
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

@media (max-width: 1024px) {
  .board {
    flex-direction: column;
  }
}
</style>
