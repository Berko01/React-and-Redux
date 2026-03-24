import classNames from 'classnames'
import React from 'react'

type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'plain'
type Size = 'xs' | 'sm' | 'md'

const variants: Record<Variant, { filled: string; outline: string }> = {
  primary:   {
    filled:  'bg-primary text-primary-foreground border-primary hover:opacity-90',
    outline: 'bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-foreground',
  },
  secondary: {
    filled:  'bg-secondary text-secondary-foreground border-secondary hover:opacity-90',
    outline: 'bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground',
  },
  success:   {
    filled:  'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 hover:border-emerald-700',
    outline: 'bg-transparent text-emerald-600 border-emerald-600 hover:bg-emerald-600 hover:text-white',
  },
  warning:   {
    filled:  'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 hover:border-amber-600',
    outline: 'bg-transparent text-amber-500 border-amber-500 hover:bg-amber-500 hover:text-white',
  },
  danger:    {
    filled:  'bg-destructive text-white border-destructive hover:opacity-90',
    outline: 'bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-white',
  },
  plain:     {
    filled:  'bg-transparent text-muted-foreground border-transparent hover:bg-accent hover:text-accent-foreground',
    outline: 'bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground',
  },
}

const sizes: Record<Size, { classes: string; border: string; iconSize: string }> = {
  xs: { classes: 'px-0 py-0 text-xs gap-1.5',          border: '',         iconSize: 'w-3.5 h-3.5' },
  sm: { classes: 'px-3 py-1 text-xs gap-1.5 font-medium', border: 'border-2', iconSize: 'w-3.5 h-3.5' },
  md: { classes: 'px-5 py-2 text-sm gap-2 font-medium',  border: 'border-2', iconSize: 'w-4 h-4'     },
}

const baseClasses = [
  'inline-flex items-center justify-center',
  'cursor-pointer',
  'transition-colors duration-200',
  'disabled:opacity-55 disabled:cursor-not-allowed',
]

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  outline?: boolean
  rounded?: boolean
  pill?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Button = ({
  variant = 'primary',
  size = 'md',
  outline = false,
  rounded = false,
  pill = false,
  leftIcon,
  rightIcon,
  className,
  children,
  ...rest
}: ButtonProps) => {
  const { classes: sizeClasses, border, iconSize } = sizes[size]
  const type = rest.type ?? 'button'

  const classes = classNames(
    ...baseClasses,
    sizeClasses,
    border,
    variants[variant][outline ? 'outline' : 'filled'],
    {
      'rounded-md':   !rounded && !pill,
      'rounded-xl':   rounded && !pill,
      'rounded-full': pill,
    },
    className
  )

  return (
    <button type={type} className={classes} {...rest}>
      {leftIcon && <span className={iconSize}>{leftIcon}</span>}
      {children}
      {rightIcon && <span className={iconSize}>{rightIcon}</span>}
    </button>
  )
}

export default Button
