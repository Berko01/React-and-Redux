import { useState } from 'react'
import { useDeleteUserMutation } from '@/store/apiSlice'
import Dropdown, { DropdownItem } from '@/components/ui/Dropdown'
import Dialog from '@/components/ui/Dialog'
import AddAlbumForm from '@/components/albums/AddAlbumForm'
import type { User } from '@/types/user'
import { FiMoreVertical, FiTrash2, FiPlus } from 'react-icons/fi'

interface UserItemActionsProps {
  user: User
}

const UserItemActions = ({ user }: UserItemActionsProps) => {
  const [deleteUser] = useDeleteUserMutation()
  const [showAddAlbum, setShowAddAlbum] = useState(false)

  return (
    <>
      <Dropdown variant="icon" label={<FiMoreVertical className="w-4 h-4" />}>
        <DropdownItem icon={<FiPlus />} onClick={() => setShowAddAlbum(true)}>
          Albüm Ekle
        </DropdownItem>
        <DropdownItem icon={<FiTrash2 />} onClick={() => deleteUser(user.id)}>
          Sil
        </DropdownItem>
      </Dropdown>

      <Dialog open={showAddAlbum} onClose={() => setShowAddAlbum(false)}>
        <Dialog.Header title="Albüm Ekle" onClose={() => setShowAddAlbum(false)} />
        <Dialog.Content>
          <AddAlbumForm userId={user.id} onClose={() => setShowAddAlbum(false)} />
        </Dialog.Content>
      </Dialog>
    </>
  )
}

export default UserItemActions
