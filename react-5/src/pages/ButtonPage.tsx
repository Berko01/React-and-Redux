import Button from '../components/Button'
import { FiTrash2, FiCheckCircle } from 'react-icons/fi'

const ButtonPage = () => {
  return (
    <div className="flex items-center justify-center min-h-full p-8">
      <div className="flex flex-col gap-3 bg-white border border-gray-100 rounded-2xl shadow-sm p-10 w-full max-w-xs">
        <h1 className="text-[1.1rem] font-semibold text-gray-800 mb-2">Button</h1>

        <Button variant="primary">Primary</Button>
        <Button variant="secondary" outline>Secondary Outline</Button>
        <Button variant="danger" pill leftIcon={<FiTrash2 />}>Delete</Button>
        <Button variant="success" outline rounded rightIcon={<FiCheckCircle />}>Confirm</Button>
        <Button variant="warning" disabled>Warning Disabled</Button>
        <Button variant="plain">Plain</Button>
      </div>
    </div>
  )
}

export default ButtonPage
