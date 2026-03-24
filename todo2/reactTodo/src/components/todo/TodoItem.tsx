import Typography from '../ui/Typography'
import type { Todo } from '../../types/Todo'
import ActionGroup from '../ui/ActionGroup';
import './TodoItem.css'
import { useState } from 'react';
import TodoItemEdit from './TodoItemEdit';
import { MdEdit } from 'react-icons/md';
import { IoClose } from 'react-icons/io5';
import { deleteTodo } from '../../store/todosSlice'
import type { AppDispatch } from '../../store';
import { useDispatch } from 'react-redux';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const dispatch = useDispatch<AppDispatch>();

  return (
    <>
      {isEditing ? (
        <div>
          <TodoItemEdit todo={todo} onClose={() => setIsEditing(false)} />
        </div>
      ) : (
        <div className="todo-item">
          <Typography className="todo-item-text">{todo.value}</Typography>
          <ActionGroup>
            <button
              type="button"
              className="todo-item-btn"
              onClick={() => setIsEditing(true)}>
              <MdEdit /></button>
            <button
              type="button"
              className="todo-item-btn"
              onClick={() => dispatch(deleteTodo(todo.id))}>
              <IoClose />
            </button>
          </ActionGroup>
        </div>
      )}
    </>
  )
}

export default TodoItem
