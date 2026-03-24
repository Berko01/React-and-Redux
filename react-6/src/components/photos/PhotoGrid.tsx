import Skeleton from '@/components/ui/Skeleton'
import Image from '@/components/ui/Image'
import Dropdown, { DropdownItem } from '@/components/ui/Dropdown'
import { useGetPhotosByAlbumQuery, useDeletePhotoMutation } from '@/store/apiSlice'
import { FiMoreVertical, FiTrash2 } from 'react-icons/fi'

interface PhotoGridProps {
  albumId: number | null
}

const PhotoGrid = ({ albumId }: PhotoGridProps) => {
  const { data: photos = [], isLoading } = useGetPhotosByAlbumQuery(albumId!, { skip: albumId === null })
  const [deletePhoto] = useDeletePhotoMutation()

  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-2 p-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} height="80px" rounded="lg" />
        ))}
      </div>
    )
  }

  if (photos.length === 0) return null

  return (
    <div className="grid grid-cols-3 gap-2 p-3">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-muted/60"
          title={photo.title}
        >
          <Image src={photo.url} alt={photo.title} />
          <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Dropdown variant="icon" label={<FiMoreVertical className="w-3.5 h-3.5" />}>
              <DropdownItem intent="danger" icon={<FiTrash2 />} onClick={() => deletePhoto({ id: photo.id, albumId: photo.albumId })}>
                Sil
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PhotoGrid
