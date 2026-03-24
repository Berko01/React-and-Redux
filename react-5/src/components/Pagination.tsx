import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import classNames from 'classnames'

const PER_PAGE_OPTIONS = [5, 10, 20, 50]

interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  perPage: number
  onChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
  showTotal?: boolean
}

const getPageWindow = (current: number, total: number): (number | '...')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages: (number | '...')[] = [1]

  if (current > 3) pages.push('...')

  const start = Math.max(2, current - 1)
  const end   = Math.min(total - 1, current + 1)
  for (let i = start; i <= end; i++) pages.push(i)

  if (current < total - 2) pages.push('...')

  pages.push(total)
  return pages
}

const Pagination = ({ page, totalPages, totalItems, perPage, onChange, onPerPageChange, showTotal = true }: PaginationProps) => {
  const from = (page - 1) * perPage + 1
  const to   = Math.min(page * perPage, totalItems)

  return (
    <div className="flex items-center justify-between px-1">
      <div className="flex items-center gap-2">
        {showTotal && (
          <p className="text-xs text-gray-400">{from}–{to} / {totalItems} kayıt</p>
        )}
        <div className="flex items-center gap-1.5">
          <label className="text-xs text-gray-400">Sayfa başına</label>
          <select
            value={perPage}
            onChange={(e) => onPerPageChange(Number(e.target.value))}
            className="text-xs text-gray-600 bg-white border border-gray-200 rounded-md px-2 py-1 cursor-pointer hover:border-gray-300 transition-colors"
          >
            {PER_PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
        >
          <FiChevronLeft className="w-4 h-4" />
        </button>

        {getPageWindow(page, totalPages).map((p, i) =>
          p === '...'
            ? <span key={`ellipsis-${i}`} className="w-8 h-8 flex items-center justify-center text-xs text-gray-400">…</span>
            : (
              <button
                key={p}
                className={classNames(
                  'w-8 h-8 rounded-lg text-xs font-medium transition-colors',
                  p === page
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
                onClick={() => onChange(p)}
              >
                {p}
              </button>
            )
        )}

        <button
          className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
        >
          <FiChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default Pagination
