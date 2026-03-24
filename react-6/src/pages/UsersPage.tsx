import { useState } from 'react'
import UserList from '@/components/users/UserList'
import AddUserForm from '@/components/users/AddUserForm'
import Dialog from '@/components/ui/Dialog'
import Button from '@/components/ui/Button'
import Typography from '@/components/ui/Typography'
import { FiPlus } from 'react-icons/fi'

export function UsersPage() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <Typography as="h1" variant="h1">Kullanıcılar</Typography>
        <Button
          variant="primary"
          pill
          leftIcon={<FiPlus />}
          onClick={() => setShowForm(true)}
        >
          Kullanıcı Ekle
        </Button>
      </div>
      <Dialog open={showForm} onClose={() => setShowForm(false)}>
        <Dialog.Header title="Kullanıcı Ekle" onClose={() => setShowForm(false)} />
        <Dialog.Content>
          <AddUserForm onClose={() => setShowForm(false)} />
        </Dialog.Content>
      </Dialog>
      <UserList />
    </div>
  )
}
