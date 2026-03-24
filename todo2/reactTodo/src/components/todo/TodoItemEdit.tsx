import { useState } from 'react'
import type { Todo } from '../../types/Todo'
import Input from '../ui/Input'
import ActionGroup from '../ui/ActionGroup'
import { FiCheck, FiX } from 'react-icons/fi'
import './TodoItem.css'
import { useDispatch } from 'react-redux'
import { updateTodo } from '../../store/todosSlice'
import type { AppDispatch } from '../../store'

type TodoEditProps = {
  todo: Todo
  onClose: () => void
}

const TodoItemEdit = ({ todo, onClose }: TodoEditProps) => {
  const [draftValue, setDraftValue] = useState(todo.value)
  const dispatch = useDispatch<AppDispatch>()

  const handleSubmit = (event: { preventDefault(): void }) => {
    event.preventDefault()
    const trimmedValue = draftValue.trim()
    if (!trimmedValue) return
    dispatch(updateTodo({ id: todo.id, value: trimmedValue }))
    onClose()
  }

  return (
    <form className="todo-item" onSubmit={handleSubmit}>
      <Input
        className="todo-edit-input"
        placeholder="Enter your todo"
        value={draftValue}
        required
        onChange={(event) => setDraftValue(event.target.value)}
      />
      <ActionGroup>
        <button
          type="button"
          className="todo-item-btn"
          onClick={onClose}>
          <FiX size={15} /></button>
        <button
          type="submit"
          className="todo-item-btn">
          <FiCheck size={15} />
        </button>
      </ActionGroup>
    </form>
  )
}

export default TodoItemEdit;
