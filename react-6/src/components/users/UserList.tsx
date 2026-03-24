import { useGetUsersQuery } from '@/store/apiSlice'
import UserItem from './UserItem'
import Skeleton from '@/components/ui/Skeleton'

const UserList = () => {
  const { data: users = [], isLoading } = useGetUsersQuery()

  if (isLoading) {
    return (
      <Skeleton.Group>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} height="68px" rounded="xl" />
        ))}
      </Skeleton.Group>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {users.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  )
}

export default UserList
