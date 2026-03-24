import Input from '../ui/Input'
import Button from '../ui/Button'
import './TodoForm.css'
import { useDispatch } from 'react-redux';
import { addTodo } from '../../store/todosSlice';
import type { AppDispatch } from '../../store';
import { useState } from 'react';

const AddTodoForm = () => {
    const dispatch = useDispatch<AppDispatch>()
    const [inputValue, setInputValue] = useState('')

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event?.preventDefault();
        const trimmedValue = inputValue.trim()
        if (!trimmedValue) return;
        dispatch(addTodo(trimmedValue))
        setInputValue('')
    }

    return (
        <div>
            <form className='todo-form' onSubmit={handleSubmit}>
                <Input
                    className='todo-input'
                    containerClassName='todo-input-container'
                    placeholder="Enter your todo"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                />
                <Button type='submit' className='todo-button' variant="primary" size="md">
                    Add Todo
                </Button>
            </form>
        </div>
    )
}

export default AddTodoForm
