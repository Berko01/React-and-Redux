import classNames from 'classnames'
import React from 'react'

type Size = 'sm' | 'md' | 'lg'
type Variant = 'default' | 'ghost'

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-12 w-12',
}

const variantClasses: Record<Variant, string> = {
  default:
    'border border-border bg-card/90 text-muted-foreground shadow-sm backdrop-blur hover:bg-accent hover:text-accent-foreground',
  ghost:
    'border border-transparent bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground',
}

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: Size
  variant?: Variant
  pressed?: boolean
}

const IconButton = ({
  size = 'md',
  variant = 'default',
  pressed,
  className,
  children,
  ...rest
}: IconButtonProps) => {
  const type = rest.type ?? 'button'

  return (
    <button
      type={type}
      aria-pressed={pressed}
      data-pressed={pressed}
      className={classNames(
        'inline-flex items-center justify-center rounded-full transition-colors duration-200',
        'cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export default IconButton
