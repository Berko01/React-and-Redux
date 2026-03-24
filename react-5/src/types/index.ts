export interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
}

export interface Sort {
  key: string | null
  direction: 'asc' | 'desc' | null
}

export interface PaginatedResponse<T> {
  data: T[]
  pages: number
  items: number
  first: number
  prev: number | null
  next: number | null
  last: number
}
