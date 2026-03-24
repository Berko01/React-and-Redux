import { useState } from 'react'
import Table, {
  TableHead, TableBody, TableRow, TableHeadCell, TableCell,
} from '../components/Table'
import Pagination from '../components/Pagination'
import useUsers from '../hooks/useUsers'
import type { Sort } from '../types'

const DEFAULT_PER_PAGE = 5


const columns: { key: string; label: string; sortable?: boolean }[] = [
  { key: 'id',     label: '#',      sortable: false },
  { key: 'name',   label: 'Name',   sortable: true  },
  { key: 'email',  label: 'Email',  sortable: true  },
  { key: 'role',   label: 'Role',   sortable: true  },
  { key: 'status', label: 'Status', sortable: false },
]

const statusClass = (status: string) =>
  status === 'Active'
    ? 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700'
    : 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500'

const nextDirection = (current: Sort['direction']): Sort['direction'] =>
  current === null ? 'asc' : current === 'asc' ? 'desc' : null

const LoadingRow = () => (
  <TableRow>
    <TableCell colSpan={columns.length} className="text-center text-gray-400 py-6">
      Yükleniyor...
    </TableCell>
  </TableRow>
)

const TablePage = () => {
  const [sort, setSort]       = useState<Sort>({ key: null, direction: null })
  const [page, setPage]       = useState(1)
  const [perPage, setPerPage] = useState(DEFAULT_PER_PAGE)

  const { users, totalPages, totalItems, loading, error } = useUsers(sort, page, perPage)

  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  const handleSort = (key: string) => {
    setPage(1)
    setSort((prev) =>
      prev.key === key
        ? { key: nextDirection(prev.direction) ? key : null, direction: nextDirection(prev.direction) }
        : { key, direction: 'asc' }
    )
  }

  return (
    <div className="flex items-start justify-center min-h-full p-8">
      <div className="flex flex-col gap-4 w-full max-w-3xl">
        <h1 className="text-[1.1rem] font-semibold text-gray-800">Table</h1>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 px-4 py-2 rounded-md">
            Hata: {error}
          </p>
        )}

        <Table>
          <TableHead>
            <TableRow>
              {columns.map(({ key, label, sortable }) => (
                <TableHeadCell
                  key={key}
                  sortable={sortable}
                  sortDirection={sortable && sort.key === key ? sort.direction : null}
                  onSort={sortable ? () => handleSort(key) : undefined}
                >
                  {label}
                </TableHeadCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? <LoadingRow /> : users.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="text-gray-400">{u.id}</TableCell>
                <TableCell className="font-medium text-gray-900">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.role}</TableCell>
                <TableCell><span className={statusClass(u.status)}>{u.status}</span></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {!loading && totalPages > 0 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            totalItems={totalItems}
            perPage={perPage}
            onChange={setPage}
            onPerPageChange={handlePerPageChange}
          />
        )}
      </div>
    </div>
  )
}

export default TablePage
