import { useState, useEffect } from 'react'
import { getUsers } from '../api/users'
import type { Sort, User } from '../types'

const useUsers = (sort: Sort, page: number, perPage = 5) => {
  const [users, setUsers] = useState<User[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError(null)

    getUsers(sort, page, perPage, controller.signal)
      .then((res) => {
        setUsers(res.data)
        setTotalPages(res.pages)
        setTotalItems(res.items)
      })
      .catch((err: Error) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [sort.key, sort.direction, page, perPage])

  return { users, totalPages, totalItems, loading, error }
}

export default useUsers
