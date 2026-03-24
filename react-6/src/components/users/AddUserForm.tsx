import { useState } from 'react'
import { useCreateUserMutation } from '@/store/apiSlice'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface AddUserFormProps {
  onClose: () => void
}

const emptyForm = { name: '', role: '', status: '' }

const AddUserForm = ({ onClose }: AddUserFormProps) => {
  const [createUser, { isLoading: isPending }] = useCreateUserMutation()
  const [form, setForm] = useState(emptyForm)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.name.trim() || !form.role.trim() || !form.status.trim()) return
    await createUser(form)
    setForm(emptyForm)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        id="name"
        name="name"
        label="Ad"
        placeholder="Kullanıcı adı"
        value={form.name}
        onChange={handleChange}
      />
      <Input
        id="role"
        name="role"
        label="Rol"
        placeholder="örn. Admin, Editor"
        value={form.role}
        onChange={handleChange}
      />
      <Input
        id="status"
        name="status"
        label="Durum"
        placeholder="örn. active, inactive"
        value={form.status}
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

export default AddUserForm
