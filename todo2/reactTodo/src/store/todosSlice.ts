import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Todo } from '../types/Todo'

interface TodosState {
  todos: Todo[]
}

const initialState: TodosState = {
  todos: [],
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.todos.push({ id: Date.now(), value: action.payload })
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    updateTodo: (state, action: PayloadAction<{ id: number; value: string }>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id)
      if (todo) todo.value = action.payload.value
    },
  },
})

export const { addTodo, deleteTodo, updateTodo } = todosSlice.actions
export default todosSlice.reducer
