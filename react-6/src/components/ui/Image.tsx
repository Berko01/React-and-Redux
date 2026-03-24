import { useState } from 'react'
import classNames from 'classnames'
import Skeleton from './Skeleton'
import { FiImage } from 'react-icons/fi'

type Fit = 'cover' | 'contain' | 'fill'

const fitClasses: Record<Fit, string> = {
  cover:   'object-cover',
  contain: 'object-contain',
  fill:    'object-fill',
}

interface ImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src: string
  alt: string
  fit?: Fit
  wrapperClassName?: string
}

const Image = ({ src, alt, fit = 'cover', className, wrapperClassName, ...rest }: ImageProps) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div className={classNames('relative w-full h-full', wrapperClassName)}>
      {status === 'loading' && (
        <Skeleton className="absolute inset-0" rounded="none" />
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <FiImage className="w-5 h-5 text-muted-foreground" />
        </div>
      )}
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          className={classNames(
            'w-full h-full',
            fitClasses[fit],
            status === 'loading' && 'invisible',
            className
          )}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          {...rest}
        />
      )}
    </div>
  )
}

export default Image
