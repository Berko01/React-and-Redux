import classNames from 'classnames'
import { createContext, useContext } from 'react'
import { FiChevronUp, FiChevronDown } from 'react-icons/fi'
import React from 'react'

type SortDirection = 'asc' | 'desc' | null

const SortNeutral = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 10l3 3 3-3M5 6l3-3 3 3" />
  </svg>
)

interface TableContextType {
  striped: boolean
  hoverable: boolean
}

const TableContext = createContext<TableContextType>({ striped: false, hoverable: true })

const styles = {
  wrapper:      'w-full overflow-hidden border border-gray-200 rounded-xl',
  table:        'w-full text-sm text-left border-collapse',
  thead:        'bg-gray-50 border-b border-gray-200',
  tbody:        '',
  headCell:     'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap',
  row:          'border-b border-gray-100 last:border-none',
  rowHoverable: 'transition-colors duration-150 hover:bg-gray-50',
  rowStriped:   'even:bg-gray-50/60',
  cell:         'px-4 py-3 text-gray-700 whitespace-nowrap',
}

export const TableHead = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={classNames(styles.thead, className)} {...props}>
    {children}
  </thead>
)

export const TableBody = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={classNames(styles.tbody, className)} {...props}>
    {children}
  </tbody>
)

export const TableRow = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => {
  const { striped, hoverable } = useContext(TableContext)

  return (
    <tr
      className={classNames(
        styles.row,
        hoverable && styles.rowHoverable,
        striped && styles.rowStriped,
        className
      )}
      {...props}
    >
      {children}
    </tr>
  )
}

interface TableHeadCellProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean
  sortDirection?: SortDirection
  onSort?: () => void
}

export const TableHeadCell = ({ children, sortable, sortDirection, onSort, className, ...props }: TableHeadCellProps) => {
  const SortIcon = sortDirection === 'asc'
    ? FiChevronUp
    : sortDirection === 'desc'
      ? FiChevronDown
      : SortNeutral

  return (
    <th
      className={classNames(
        styles.headCell,
        sortable && 'cursor-pointer select-none hover:text-gray-700',
        className
      )}
      onClick={sortable ? onSort : undefined}
      {...props}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {sortable && (
          <SortIcon className={classNames(
            'w-3.5 h-3.5 transition-colors',
            sortDirection ? 'text-gray-700' : 'text-gray-300'
          )} />
        )}
      </span>
    </th>
  )
}

export const TableCell = ({ children, className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={classNames(styles.cell, className)} {...props}>
    {children}
  </td>
)

interface TableProps extends React.HTMLAttributes<HTMLDivElement> {
  striped?: boolean
  hoverable?: boolean
}

const Table = ({ children, striped = false, hoverable = true, className, ...props }: TableProps) => {
  return (
    <TableContext.Provider value={{ striped, hoverable }}>
      <div className={classNames(styles.wrapper, className)}>
        <table className={styles.table} {...props}>
          {children}
        </table>
      </div>
    </TableContext.Provider>
  )
}

export default Table
