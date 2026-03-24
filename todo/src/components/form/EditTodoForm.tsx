'use client'

import { useState } from 'react'
import type { Todo } from '@/types/Todo'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import ActionGroup from '@/components/ui/ActionGroup'
import { FiCheck, FiX } from 'react-icons/fi'
import { useUpdateTodoMutation } from '@/store/apiSlice'
import styles from '@/components/list/styles/TodoItem.module.css'

type EditTodoFormProps = {
  todo: Todo
  onClose: () => void
}

const EditTodoForm = ({ todo, onClose }: EditTodoFormProps) => {
  const [draftValue, setDraftValue] = useState(todo.value)
  const [updateTodo, { isLoading }] = useUpdateTodoMutation()

  const handleSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    const trimmedValue = draftValue.trim()
    if (!trimmedValue) return
    await updateTodo({ id: todo.id, data: { value: trimmedValue } })
    onClose()
  }

  return (
    <form className={styles.item} onSubmit={handleSubmit}>
      <Input
        className={styles.editInput}
        placeholder="Enter your todo"
        value={draftValue}
        required
        disabled={isLoading}
        onChange={(e) => setDraftValue(e.target.value)}
      />
      <ActionGroup className={styles.actions}>
        <Button type="button" className={styles.btn} disabled={isLoading} onClick={onClose}>
          <FiX />
        </Button>
        <Button type="submit" className={styles.btn} disabled={isLoading}>
          <FiCheck />
        </Button>
      </ActionGroup>
    </form>
  )
}

export default EditTodoForm
