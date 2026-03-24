import { useSelector } from 'react-redux'
import type { RootState } from '../../store'
import TodoItem from './TodoItem'
import './TodoList.css'

const TodoList = () => {
  const todos = useSelector((state: RootState) => state.todos.todos)
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList
