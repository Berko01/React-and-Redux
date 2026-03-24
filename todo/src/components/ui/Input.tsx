import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  containerClassName?: string
}

const Input = ({ label, error, className, containerClassName, id, ...rest }: InputProps) => {
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={id}>{label}</label>
      )}
      <input
        id={id}
        className={className}
        {...rest}
      />
      {error && <p>{error}</p>}
    </div>
  )
}

export default Input
