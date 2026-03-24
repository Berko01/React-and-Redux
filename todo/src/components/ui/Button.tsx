import React from 'react'

type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'plain'
type Size = 'xs' | 'sm' | 'md'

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
  variant: _variant,
  size: _size,
  outline: _outline,
  rounded: _rounded,
  pill: _pill,
  leftIcon,
  rightIcon,
  className,
  children,
  ...rest
}: ButtonProps) => {
  const type = rest.type ?? 'button'

  return (
    <button type={type} className={className} {...rest}>
      {leftIcon && <span>{leftIcon}</span>}
      {children}
      {rightIcon && <span>{rightIcon}</span>}
    </button>
  )
}

export default Button
