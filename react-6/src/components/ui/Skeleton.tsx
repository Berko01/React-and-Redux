import classNames from 'classnames'

interface SkeletonProps {
  width?: string
  height?: string
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  className?: string
}

const roundedMap = {
  none: 'rounded-none',
  sm:   'rounded-sm',
  md:   'rounded-md',
  lg:   'rounded-lg',
  xl:   'rounded-xl',
  full: 'rounded-full',
}

const Skeleton = ({
  width,
  height,
  rounded = 'md',
  className,
}: SkeletonProps) => {
  return (
    <div
      className={classNames(
        'animate-pulse bg-muted',
        roundedMap[rounded],
        className
      )}
      style={{ width, height }}
    />
  )
}

interface SkeletonGroupProps {
  children: React.ReactNode
  className?: string
}

const SkeletonGroup = ({ children, className }: SkeletonGroupProps) => (
  <div className={classNames('flex flex-col gap-2', className)}>
    {children}
  </div>
)

Skeleton.Group = SkeletonGroup

export default Skeleton
