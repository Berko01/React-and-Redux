'use client'

import TodoItem from './TodoItem'
import { useGetTodosQuery } from '@/store/apiSlice'
import styles from './styles/TodoList.module.css'

const TodoList = () => {
  const { data: todos = [] } = useGetTodosQuery()

  return (
    <div className={styles.list}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList
