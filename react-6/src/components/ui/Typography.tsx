import classNames from 'classnames'
import React from 'react'

type Variant = 'h1' | 'h2' | 'h3' | 'body-md' | 'body' | 'label' | 'caption'
type Color = 'default' | 'muted' | 'destructive'

const variantClasses: Record<Variant, string> = {
  h1:       'text-xl font-semibold',
  h2:       'text-base font-semibold',
  h3:       'text-sm font-semibold',
  'body-md':'text-sm font-medium',
  body:     'text-sm',
  label:    'text-xs font-medium',
  caption:  'text-xs',
}

const colorClasses: Record<Color, string> = {
  default:     'text-foreground',
  muted:       'text-muted-foreground',
  destructive: 'text-destructive',
}

const defaultTag: Record<Variant, React.ElementType> = {
  h1:       'h1',
  h2:       'h2',
  h3:       'h3',
  'body-md':'span',
  body:     'span',
  label:    'span',
  caption:  'span',
}

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: Variant
  color?: Color
  as?: React.ElementType
  htmlFor?: string
}

const Typography = ({
  variant = 'body',
  color = 'default',
  as,
  className,
  children,
  ...rest
}: TypographyProps) => {
  const Tag = as ?? defaultTag[variant]

  return (
    <Tag
      className={classNames(variantClasses[variant], colorClasses[color], className)}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Typography
