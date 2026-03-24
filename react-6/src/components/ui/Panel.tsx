import classNames from 'classnames'
import React from 'react'

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={classNames(
          'min-w-40',
          'rounded-xl border border-border bg-popover text-popover-foreground',
          'shadow-[0_8px_24px_rgba(0,0,0,0.16)]',
          'p-1 z-[9999] flex flex-col',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Panel.displayName = 'Panel'

export default Panel
