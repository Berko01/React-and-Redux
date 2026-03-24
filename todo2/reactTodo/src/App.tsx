import './App.css'
import Typography from './components/ui/Typography'
import TodoForm from './components/todo/AddTodoForm'
import Panel from './components/ui/Panel'
import TodoList from './components/todo/TodoList'

function App() {

  return (
    <main className='app'>
        <Panel className='todo-panel'>
          <Typography variant="h1" color="default">Todo List</Typography>
          <TodoForm />
          <TodoList />
        </Panel>
    </main>
  )
}

export default App
