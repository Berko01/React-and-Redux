import { useState, useRef, useEffect, useCallback, createContext, useContext } from 'react'
import { createPortal } from 'react-dom'
import { FiChevronDown } from 'react-icons/fi'
import classNames from 'classnames'
import Panel from './Panel'
import React from 'react'

interface DropdownContextType {
  close: () => void
}

const DropdownContext = createContext<DropdownContextType | null>(null)

const styles = {
  wrapper:        'relative inline-block',
  trigger:        'inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-[0.9rem] font-medium text-foreground cursor-pointer transition-colors duration-150 hover:bg-accent hover:text-accent-foreground',
  triggerOpen:    'bg-accent text-accent-foreground',
  triggerIcon:    'cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground',
  triggerIconOpen:'bg-accent text-accent-foreground',
  icon:           'w-4 h-4 text-muted-foreground transition-transform duration-200',
  item:           'flex items-center gap-2 w-full px-3 py-2 text-sm bg-transparent border-none rounded-md cursor-pointer text-left transition-colors duration-150 disabled:opacity-45 disabled:cursor-not-allowed',
  itemDefault:    'text-popover-foreground hover:enabled:bg-accent hover:enabled:text-accent-foreground',
  itemDanger:     'text-popover-foreground hover:enabled:bg-destructive/10 hover:enabled:text-destructive hover:enabled:[&_span]:text-destructive',
  itemIcon:       'flex items-center text-muted-foreground text-base',
  divider:        'my-1 border-none border-t border-border',
}

interface DropdownItemProps {
  children: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
  intent?: 'default' | 'danger'
  onClick?: () => void
}

export const DropdownItem = ({ children, icon, disabled, intent = 'default', onClick }: DropdownItemProps) => {
  const ctx = useContext(DropdownContext)

  const handleClick = () => {
    onClick?.()
    ctx?.close()
  }

  return (
    <button
      type="button"
      className={classNames(styles.item, intent === 'danger' ? styles.itemDanger : styles.itemDefault)}
      onClick={handleClick}
      disabled={disabled}
    >
      {icon && <span className={styles.itemIcon}>{icon}</span>}
      {children}
    </button>
  )
}

export const DropdownDivider = () => <hr className={styles.divider} />

interface DropdownProps {
  label: React.ReactNode
  children: React.ReactNode
  variant?: 'default' | 'icon'
}

const Dropdown = ({ label, children, variant = 'default' }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({})
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef    = useRef<HTMLDivElement>(null)

  const open = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setMenuStyle({
        position: 'fixed',
        top: rect.bottom + 6,
        left: rect.left,
        minWidth: rect.width,
      })
    }
    setIsOpen(true)
  }

  const close = () => setIsOpen(false)

  const toggle = () => (isOpen ? close() : open())

  const handleOutside = useCallback((e: MouseEvent) => {
    const target = e.target as Node
    if (
      !triggerRef.current?.contains(target) &&
      !menuRef.current?.contains(target)
    ) {
      setIsOpen(false)
    }
  }, [])

  const handleScroll = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('scroll', handleScroll, true)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [isOpen, handleOutside, handleScroll])

  return (
    <DropdownContext.Provider value={{ close }}>
      <div className={styles.wrapper}>
        {variant === 'icon' ? (
          <button
            type="button"
            ref={triggerRef}
            className={classNames(styles.triggerIcon, isOpen && styles.triggerIconOpen)}
            onClick={toggle}
          >
            {label}
          </button>
        ) : (
          <button
            type="button"
            ref={triggerRef}
            className={classNames(styles.trigger, isOpen && styles.triggerOpen)}
            onClick={toggle}
          >
            {label}
            <FiChevronDown className={classNames(styles.icon, isOpen && 'rotate-180')} />
          </button>
        )}

        {isOpen &&
          createPortal(
            <Panel ref={menuRef} style={menuStyle}>
              {children}
            </Panel>,
            document.body
          )}
      </div>
    </DropdownContext.Provider>
  )
}

export default Dropdown
