import classNames from 'classnames'
import React from 'react'

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const Panel = ({ children, className, ...props }: PanelProps) => {
  return (
    <div
      className={classNames(
        'absolute top-[calc(100%+6px)] left-0 min-w-40',
        'bg-white border border-gray-200 rounded-xl',
        'shadow-[0_4px_16px_rgba(0,0,0,0.08)]',
        'p-1 z-100 flex flex-col',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Panel
