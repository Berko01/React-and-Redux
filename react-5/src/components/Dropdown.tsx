import { useState, useRef, useEffect, createContext, useContext } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import classNames from 'classnames'
import Panel from './Panel'
import React from 'react'

interface DropdownContextType {
  close: () => void
}

const DropdownContext = createContext<DropdownContextType | null>(null)

const styles = {
  wrapper:     'relative inline-block',
  trigger:     'inline-flex items-center gap-2 px-4 py-2 text-[0.9rem] font-medium text-gray-900 bg-white border border-gray-300 rounded-lg cursor-pointer transition-colors duration-150 hover:bg-gray-50 hover:border-gray-400',
  triggerOpen: 'bg-gray-50 border-gray-500',
  icon:        'w-4 h-4 text-gray-500 transition-transform duration-200',
  item:        'flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 bg-transparent border-none rounded-md cursor-pointer text-left transition-colors duration-150 hover:enabled:bg-gray-100 disabled:opacity-45 disabled:cursor-not-allowed',
  itemIcon:    'flex items-center text-gray-500 text-base',
  divider:     'border-none border-t border-gray-200 my-1',
}

interface DropdownItemProps {
  children: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
  onClick?: () => void
}

export const DropdownItem = ({ children, icon, disabled, onClick }: DropdownItemProps) => {
  const ctx = useContext(DropdownContext)

  const handleClick = () => {
    onClick?.()
    ctx?.close()
  }

  return (
    <button className={styles.item} onClick={handleClick} disabled={disabled}>
      {icon && <span className={styles.itemIcon}>{icon}</span>}
      {children}
    </button>
  )
}

export const DropdownDivider = () => <hr className={styles.divider} />

interface DropdownProps {
  label: React.ReactNode
  children: React.ReactNode
}

const Dropdown = ({ label, children }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <DropdownContext.Provider value={{ close: () => setIsOpen(false) }}>
      <div className={styles.wrapper} ref={ref}>
        <button
          className={classNames(styles.trigger, isOpen && styles.triggerOpen)}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {label}
          <FiChevronDown className={classNames(styles.icon, isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          <Panel>
            {children}
          </Panel>
        )}
      </div>
    </DropdownContext.Provider>
  )
}

export default Dropdown
