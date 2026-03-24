import { useGetAlbumsByUserQuery } from '@/store/apiSlice'
import AlbumItem from './AlbumItem'
import Skeleton from '@/components/ui/Skeleton'

interface AlbumListProps {
  userId: number | null
}

const AlbumList = ({ userId }: AlbumListProps) => {
  const { data: albums = [], isLoading } = useGetAlbumsByUserQuery(userId!, { skip: userId === null })

  if (isLoading) {
    return (
      <Skeleton.Group className="p-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} height="40px" rounded="lg" />
        ))}
      </Skeleton.Group>
    )
  }

  if (albums.length === 0) return null

  return (
    <div className="flex flex-col gap-1.5 p-3">
      {albums.map((album) => (
        <AlbumItem key={album.id} album={album} />
      ))}
    </div>
  )
}

export default AlbumList
