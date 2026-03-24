import classNames from 'classnames'
import React from 'react'

interface CollapsibleProps {
  open: boolean
  children: React.ReactNode
  className?: string
}

const Collapsible = ({ open, children, className }: CollapsibleProps) => {
  return (
    <div
      className={classNames(
        'grid transition-[grid-template-rows] duration-300 ease-in-out',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      )}
    >
      <div className={classNames('overflow-hidden', className)}>
        {children}
      </div>
    </div>
  )
}

export default Collapsible
