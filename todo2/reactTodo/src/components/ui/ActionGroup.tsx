import type { ReactNode } from 'react'

interface ActionGroupProps {
  children: ReactNode
  className?: string
}

const ActionGroup = ({ children, className }: ActionGroupProps) => {
  return (
    <div className={`todo-item-actions${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

export default ActionGroup
