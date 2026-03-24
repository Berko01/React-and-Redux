import React from 'react'

type Variant = 'h1' | 'h2' | 'h3' | 'body-md' | 'body' | 'label' | 'caption'
type Color = 'default' | 'muted' | 'destructive'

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
  color: _color,
  as,
  className,
  children,
  ...rest
}: TypographyProps) => {
  const Tag = as ?? defaultTag[variant]

  return (
    <Tag className={className} {...rest}>
      {children}
    </Tag>
  )
}

export default Typography
