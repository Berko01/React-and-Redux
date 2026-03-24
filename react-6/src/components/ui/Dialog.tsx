import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import classNames from 'classnames'
import { FiX } from 'react-icons/fi'

interface DialogHeaderProps {
  title: string
  onClose: () => void
}

const Header = ({ title, onClose }: DialogHeaderProps) => (
  <div className="flex items-center justify-between border-b border-border px-5 pb-4 pt-5">
    <h2 id="dialog-title" className="text-base font-semibold text-card-foreground">
      {title}
    </h2>
    <button
      type="button"
      onClick={onClose}
      className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
      aria-label="Kapat"
    >
      <FiX className="w-4 h-4" />
    </button>
  </div>
)

interface DialogContentProps {
  children: React.ReactNode
  className?: string
}

const Content = ({ children, className }: DialogContentProps) => (
  <div className={classNames('p-5', className)}>{children}</div>
)

interface DialogProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}

const Dialog = ({ open, onClose, children, className }: DialogProps) => {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center" role="presentation">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className={classNames(
          'relative z-10 w-full max-w-md mx-4',
          'rounded-2xl border border-border bg-card text-card-foreground shadow-[0_12px_40px_rgba(0,0,0,0.18)]',
          'flex flex-col',
          className
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

Dialog.Header = Header
Dialog.Content = Content

export default Dialog
