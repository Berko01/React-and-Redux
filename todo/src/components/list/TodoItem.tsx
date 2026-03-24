'use client'

import { useState } from 'react'
import { MdEdit } from 'react-icons/md'
import { TbTrash } from 'react-icons/tb'
import type { Todo } from '@/types/Todo'
import Typography from '@/components/ui/Typography'
import Button from '@/components/ui/Button'
import ActionGroup from '@/components/ui/ActionGroup'
import EditTodoForm from '@/components/form/EditTodoForm'
import { useDeleteTodoMutation } from '@/store/apiSlice'
import styles from './styles/TodoItem.module.css'

interface TodoItemProps {
  todo: Todo
}

const TodoItem = ({ todo }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [deleteTodo] = useDeleteTodoMutation()

  if (isEditing) {
    return <EditTodoForm todo={todo} onClose={() => setIsEditing(false)} />
  }

  return (
    <div className={styles.item}>
      <Typography className={styles.text}>{todo.value}</Typography>
      <ActionGroup className={styles.actions}>
        <Button type="button" className={styles.btn} onClick={() => setIsEditing(true)}>
          <MdEdit />
        </Button>
        <Button type="button" className={styles.btn} onClick={() => deleteTodo(todo.id)}>
          <TbTrash />
        </Button>
      </ActionGroup>
    </div>
  )
}

export default TodoItem
