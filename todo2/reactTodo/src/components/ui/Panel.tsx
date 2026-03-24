import React from 'react'

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    )
  }
)

Panel.displayName = 'Panel'

export default Panel
