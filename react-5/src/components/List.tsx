import classNames from 'classnames'

interface ListItemProps {
  children: React.ReactNode
  className?: string
}

export const ListItem = ({ children, className }: ListItemProps) => (
  <li
    className={classNames(
      'flex items-center gap-3 px-4 py-3 border-b border-gray-100 last:border-0 text-sm text-gray-700',
      className
    )}
  >
    {children}
  </li>
)

interface ListProps {
  children: React.ReactNode
  className?: string
}

const List = ({ children, className }: ListProps) => (
  <ul
    className={classNames(
      'bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden',
      className
    )}
  >
    {children}
  </ul>
)

export default List
