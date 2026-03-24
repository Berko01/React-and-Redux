import classNames from 'classnames'
import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = ({ label, error, className, id, ...rest }: InputProps) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
          {label}
        </label>
      )}
      <input
        id={id}
        className={classNames(
          'w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground outline-none',
          'placeholder:text-muted-foreground',
          'transition-colors duration-150',
          'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20',
          error
            ? 'border-destructive focus-visible:ring-destructive/20'
            : 'border-input',
          className
        )}
        {...rest}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

export default Input
