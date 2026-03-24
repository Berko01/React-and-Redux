import Typography from '@/components/ui/Typography'
import Panel from '@/components/ui/Panel'
import AddTodoForm from '@/components/form/AddTodoForm'
import TodoList from '@/components/list/TodoList'
import styles from './styles/page.module.css'

export default function TodoPage() {
  return (
    <main className={styles.app}>
      <Panel className={styles.panel}>
        <Typography variant="h1">Todo List</Typography>
        <AddTodoForm />
        <TodoList />
      </Panel>
    </main>
  )
}
