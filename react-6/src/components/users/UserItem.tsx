import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/slices/albumsSlice'
import ExpandableItem from '@/components/ui/ExpandableItem'
import AlbumList from '@/components/albums/AlbumList'
import UserItemActions from './UserItemActions'
import Typography from '@/components/ui/Typography'
import type { User } from '@/types/user'

interface UserItemProps {
  user: User
}

const UserItem = ({ user }: UserItemProps) => {
  const dispatch = useAppDispatch()
  const selectedUserId = useAppSelector((s) => s.albums.selectedUserId)
  const isOpen = selectedUserId === user.id

  const handleToggle = () => {
    dispatch(selectUser(isOpen ? null : user.id))
  }

  return (
    <ExpandableItem
      isOpen={isOpen}
      onToggle={handleToggle}
      actions={<UserItemActions user={user} />}
      header={
        <div className="flex flex-col items-start gap-0.5">
          <Typography variant="body-md">{user.name}</Typography>
          <Typography variant="caption" color="muted">{user.role} · {user.status}</Typography>
        </div>
      }
    >
      <AlbumList userId={isOpen ? user.id : null} />
    </ExpandableItem>
  )
}

export default UserItem
