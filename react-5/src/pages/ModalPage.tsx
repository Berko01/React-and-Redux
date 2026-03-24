import { useState } from 'react'
import Modal, { ModalHeader, ModalBody, ModalFooter } from '../components/Modal'
import Button from '../components/Button'

const ModalPage = () => {
  const [openModal, setOpenModal] = useState<string | null>(null)

  const close = () => setOpenModal(null)

  return (
    <div className="flex items-center justify-center min-h-full p-8">
      <div className="flex flex-col gap-6 bg-white border border-gray-100 rounded-2xl shadow-sm p-10 w-full max-w-sm">
      <h1 className="text-[1.1rem] font-semibold text-gray-800">Modal</h1>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setOpenModal('basic')}>Basic</Button>
        <Button onClick={() => setOpenModal('sm')} variant="secondary">Small</Button>
        <Button onClick={() => setOpenModal('lg')} variant="secondary">Large</Button>
        <Button onClick={() => setOpenModal('noclose')} variant="plain" outline>No backdrop close</Button>
      </div>

      {/* Basic */}
      <Modal isOpen={openModal === 'basic'} onClose={close}>
        <ModalHeader onClose={close}>Modal Title</ModalHeader>
        <ModalBody>
          Modal body content goes here. You can put any content inside.
        </ModalBody>
        <ModalFooter>
          <Button variant="plain" outline onClick={close}>Cancel</Button>
          <Button onClick={close}>Confirm</Button>
        </ModalFooter>
      </Modal>

      {/* Small */}
      <Modal isOpen={openModal === 'sm'} onClose={close} size="sm">
        <ModalHeader onClose={close}>Small Modal</ModalHeader>
        <ModalBody>A smaller modal for compact content.</ModalBody>
        <ModalFooter>
          <Button onClick={close}>OK</Button>
        </ModalFooter>
      </Modal>

      {/* Large */}
      <Modal isOpen={openModal === 'lg'} onClose={close} size="lg">
        <ModalHeader onClose={close}>Large Modal</ModalHeader>
        <ModalBody>
          <p>A larger modal for more complex content. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="plain" outline onClick={close}>Cancel</Button>
          <Button onClick={close}>Confirm</Button>
        </ModalFooter>
      </Modal>

      {/* No backdrop close */}
      <Modal isOpen={openModal === 'noclose'} size="md">
        <ModalHeader>Are you sure?</ModalHeader>
        <ModalBody>
          This modal cannot be closed by clicking the backdrop or pressing Escape.
        </ModalBody>
        <ModalFooter>
          <Button variant="danger" onClick={close}>Delete</Button>
          <Button variant="plain" outline onClick={close}>Cancel</Button>
        </ModalFooter>
      </Modal>
      </div>
    </div>
  )
}

export default ModalPage
