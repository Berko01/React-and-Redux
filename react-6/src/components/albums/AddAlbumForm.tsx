import { useState } from 'react'
import { useCreateAlbumMutation } from '@/store/apiSlice'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface AddAlbumFormProps {
  userId: number
  onClose: () => void
}

const emptyForm = { title: '' }

const AddAlbumForm = ({ userId, onClose }: AddAlbumFormProps) => {
  const [createAlbum, { isLoading: isPending }] = useCreateAlbumMutation()
  const [form, setForm] = useState(emptyForm)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.title.trim()) return
    await createAlbum({ userId, title: form.title })
    setForm(emptyForm)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        id="title"
        name="title"
        label="Başlık"
        placeholder="Albüm başlığı"
        value={form.title}
        onChange={(e) => setForm({ title: e.target.value })}
      />
      <div className="flex gap-2 justify-end pt-1">
        <Button type="button" variant="plain" onClick={onClose}>
          İptal
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Ekleniyor...' : 'Ekle'}
        </Button>
      </div>
    </form>
  )
}

export default AddAlbumForm
