import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectAlbum } from '@/store/slices/photosSlice'
import ExpandableItem from '@/components/ui/ExpandableItem'
import PhotoGrid from '@/components/photos/PhotoGrid'
import AlbumItemActions from './AlbumItemActions'
import Typography from '@/components/ui/Typography'
import type { Album } from '@/types/album'

interface AlbumItemProps {
  album: Album
}

const AlbumItem = ({ album }: AlbumItemProps) => {
  const dispatch = useAppDispatch()
  const selectedAlbumId = useAppSelector((s) => s.photos.selectedAlbumId)
  const isOpen = selectedAlbumId === album.id

  const handleToggle = () => {
    dispatch(selectAlbum(isOpen ? null : album.id))
  }

  return (
    <ExpandableItem
      isOpen={isOpen}
      onToggle={handleToggle}
      size="sm"
      actions={<AlbumItemActions album={album} />}
      header={
        <Typography className="truncate">{album.title}</Typography>
      }
    >
      <PhotoGrid albumId={isOpen ? album.id : null} />
    </ExpandableItem>
  )
}

export default AlbumItem
