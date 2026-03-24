import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { FiX } from 'react-icons/fi'
import classNames from 'classnames'
import React from 'react'

type ModalSize = 'sm' | 'md' | 'lg' | 'xl'

const sizes: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
}

const styles = {
  backdrop: 'fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4',
  modal:    'relative flex flex-col w-full bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] max-h-[90vh]',
  header:   'flex items-center justify-between px-6 py-4 border-b border-gray-100',
  title:    'text-base font-semibold text-gray-900',
  close:    'flex items-center justify-center w-7 h-7 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-150 cursor-pointer',
  body:     'px-6 py-4 overflow-y-auto text-sm text-gray-600 leading-relaxed',
  footer:   'flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-100',
}

interface ModalHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void
}

export const ModalHeader = ({ children, onClose, className, ...props }: ModalHeaderProps) => (
  <div className={classNames(styles.header, className)} {...props}>
    <span className={styles.title}>{children}</span>
    {onClose && (
      <button className={styles.close} onClick={onClose}>
        <FiX className="w-4 h-4" />
      </button>
    )}
  </div>
)

export const ModalBody = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={classNames(styles.body, className)} {...props}>
    {children}
  </div>
)

export const ModalFooter = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={classNames(styles.footer, className)} {...props}>
    {children}
  </div>
)

interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean
  onClose?: () => void
  size?: ModalSize
}

const Modal = ({ isOpen, onClose, size = 'md', children, className, ...props }: ModalProps) => {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div className={styles.backdrop} onMouseDown={onClose}>
      <div
        className={classNames(styles.modal, sizes[size], className)}
        onMouseDown={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal
