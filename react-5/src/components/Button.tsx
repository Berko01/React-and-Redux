import classNames from 'classnames'
import React from 'react'

type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'plain'

const variants: Record<Variant, { filled: string; outline: string }> = {
  primary:   {
    filled:  'bg-blue-500 text-white border-blue-500 hover:bg-blue-600 hover:border-blue-600',
    outline: 'bg-transparent text-blue-500 border-blue-500 hover:bg-blue-500 hover:text-white',
  },
  secondary: {
    filled:  'bg-gray-500 text-white border-gray-500 hover:bg-gray-600 hover:border-gray-600',
    outline: 'bg-transparent text-gray-500 border-gray-500 hover:bg-gray-500 hover:text-white',
  },
  success:   {
    filled:  'bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600',
    outline: 'bg-transparent text-green-500 border-green-500 hover:bg-green-500 hover:text-white',
  },
  warning:   {
    filled:  'bg-amber-400 text-white border-amber-400 hover:bg-amber-500 hover:border-amber-500',
    outline: 'bg-transparent text-amber-400 border-amber-400 hover:bg-amber-400 hover:text-white',
  },
  danger:    {
    filled:  'bg-red-500 text-white border-red-500 hover:bg-red-600 hover:border-red-600',
    outline: 'bg-transparent text-red-500 border-red-500 hover:bg-red-500 hover:text-white',
  },
  plain:     {
    filled:  'bg-transparent text-gray-700 border-transparent hover:bg-gray-100',
    outline: 'bg-transparent text-gray-700 border-gray-300 hover:bg-gray-100',
  },
}

const baseClasses = [
  'inline-flex items-center justify-center gap-2',
  'px-5 py-2 text-sm font-medium',
  'border-2 cursor-pointer',
  'transition-colors duration-200',
  'disabled:opacity-55 disabled:cursor-not-allowed',
]

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  outline?: boolean
  rounded?: boolean
  pill?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Button = ({
  variant = 'primary',
  outline = false,
  rounded = false,
  pill = false,
  leftIcon,
  rightIcon,
  className,
  children,
  ...rest
}: ButtonProps) => {
  const classes = classNames(
    ...baseClasses,
    variants[variant][outline ? 'outline' : 'filled'],
    {
      'rounded-md':   !rounded && !pill,
      'rounded-xl':   rounded && !pill,
      'rounded-full': pill,
    },
    className
  )

  return (
    <button className={classes} {...rest}>
      {leftIcon && <span className="w-4 h-4">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="w-4 h-4">{rightIcon}</span>}
    </button>
  )
}

export default Button
