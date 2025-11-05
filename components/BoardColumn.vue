<template>
  <div class="board-column">
    <div class="column-header">
      <h2 class="column-title">{{ title }}</h2>
      <span class="column-count">{{ todos.length }}</span>
    </div>
    <div class="column-content">
      <div v-if="todos.length === 0" class="empty-state">
        タスクがありません
      </div>
      <div
        v-for="todo in todos"
        :key="todo.id"
        class="board-card"
      >
        <div class="card-content">
          <p class="card-text">{{ todo.text }}</p>
          <div class="card-actions">
            <select
              :value="todo.status"
              @change="(e) => $emit('updateStatus', todo.id, (e.target as HTMLSelectElement).value)"
              class="status-select"
            >
              <option value="todo">未着手</option>
              <option value="in-progress">進行中</option>
              <option value="done">完了</option>
            </select>
            <button @click="$emit('remove', todo.id)" class="delete-btn">
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/composables/useTodos'

defineProps<{
  title: string
  todos: Todo[]
}>()

defineEmits<{
  updateStatus: [id: number, status: string]
  remove: [id: number]
}>()
</script>

<style scoped>
.board-column {
  background: #f4f5f7;
  border-radius: 12px;
  padding: 1rem;
  min-width: 300px;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  height: fit-content;
}

.column-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #ddd;
}

.column-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.column-count {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
}

.column-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 100px;
}

.empty-state {
  text-align: center;
  color: #999;
  padding: 2rem 1rem;
  font-size: 0.95rem;
}

.board-card {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.board-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-text {
  color: #333;
  font-size: 1rem;
  line-height: 1.5;
  margin: 0;
  word-wrap: break-word;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
}

.status-select {
  flex: 1;
  padding: 0.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.85rem;
  background: white;
  cursor: pointer;
  outline: none;
  transition: border-color 0.3s ease;
}

.status-select:hover {
  border-color: #667eea;
}

.status-select:focus {
  border-color: #667eea;
}

.delete-btn {
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s ease;
  flex-shrink: 0;
}

.delete-btn:hover {
  background: #cc0000;
}
</style>
