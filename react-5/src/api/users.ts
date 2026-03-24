import http from './http'
import type { Sort, User, PaginatedResponse } from '../types'

export const getUsers = (
  sort: Sort = { key: null, direction: null },
  page = 1,
  perPage = 5,
  signal?: AbortSignal,
): Promise<PaginatedResponse<User>> => {
  const params = new URLSearchParams()
  if (sort.key && sort.direction) {
    const sortValue = sort.direction === 'desc' ? `-${sort.key}` : sort.key
    params.set('_sort', sortValue)
  }
  params.set('_page', String(page))
  params.set('_per_page', String(perPage))
  return http<PaginatedResponse<User>>(`/users?${params}`, { signal })
}
