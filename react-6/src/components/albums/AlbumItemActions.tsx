import { useState } from 'react'
import { useDeleteAlbumMutation } from '@/store/apiSlice'
import Dropdown, { DropdownItem } from '@/components/ui/Dropdown'
import Dialog from '@/components/ui/Dialog'
import AddPhotoForm from '@/components/photos/AddPhotoForm'
import type { Album } from '@/types/album'
import { FiMoreVertical, FiTrash2, FiPlus } from 'react-icons/fi'

interface AlbumItemActionsProps {
  album: Album
}

const AlbumItemActions = ({ album }: AlbumItemActionsProps) => {
  const [deleteAlbum] = useDeleteAlbumMutation()
  const [showAddPhoto, setShowAddPhoto] = useState(false)

  return (
    <>
      <Dropdown variant="icon" label={<FiMoreVertical className="w-3.5 h-3.5" />}>
        <DropdownItem icon={<FiPlus />} onClick={() => setShowAddPhoto(true)}>
          Fotoğraf Ekle
        </DropdownItem>
        <DropdownItem intent="danger" icon={<FiTrash2 />} onClick={() => deleteAlbum({ id: album.id, userId: album.userId })}>
          Sil
        </DropdownItem>
      </Dropdown>

      <Dialog open={showAddPhoto} onClose={() => setShowAddPhoto(false)}>
        <Dialog.Header title="Fotoğraf Ekle" onClose={() => setShowAddPhoto(false)} />
        <Dialog.Content>
          <AddPhotoForm albumId={album.id} onClose={() => setShowAddPhoto(false)} />
        </Dialog.Content>
      </Dialog>
    </>
  )
}

export default AlbumItemActions
