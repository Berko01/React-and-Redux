'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useCreateTodoMutation } from '@/store/apiSlice'
import styles from './styles/AddTodoForm.module.css'

const AddTodoForm = () => {
  const [createTodo] = useCreateTodoMutation()
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedValue = inputValue.trim()
    if (!trimmedValue) return
    createTodo({ value: trimmedValue })
    setInputValue('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        className={styles.input}
        containerClassName={styles.inputContainer}
        placeholder="Enter your todo"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <Button type="submit" className={styles.button}>
        Add Todo
      </Button>
    </form>
  )
}

export default AddTodoForm
