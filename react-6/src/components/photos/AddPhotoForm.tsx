import { useState } from 'react'
import { useCreatePhotoMutation } from '@/store/apiSlice'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface AddPhotoFormProps {
  albumId: number
  onClose: () => void
}

const emptyForm = { title: '', url: '' }

const AddPhotoForm = ({ albumId, onClose }: AddPhotoFormProps) => {
  const [createPhoto, { isLoading: isPending }] = useCreatePhotoMutation()
  const [form, setForm] = useState(emptyForm)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.title.trim() || !form.url.trim()) return
    await createPhoto({ albumId, title: form.title, url: form.url })
    setForm(emptyForm)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        id="title"
        name="title"
        label="Başlık"
        placeholder="Fotoğraf başlığı"
        value={form.title}
        onChange={handleChange}
      />
      <Input
        id="url"
        name="url"
        label="URL"
        placeholder="https://..."
        value={form.url}
        onChange={handleChange}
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

export default AddPhotoForm
