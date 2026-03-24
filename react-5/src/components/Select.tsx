import { useState, useRef, useEffect, createContext, useContext } from 'react'
import { FiChevronDown, FiCheck } from 'react-icons/fi'
import classNames from 'classnames'
import Panel from './Panel'
import React from 'react'

interface SelectContextType {
  select: (value: string, label: React.ReactNode) => void
  selectedValue: string | null | undefined
}

const SelectContext = createContext<SelectContextType | null>(null)

const styles = {
  wrapper:      'relative inline-block',
  trigger:      'inline-flex items-center justify-between gap-2 w-full px-4 py-2 text-[0.9rem] font-medium bg-white border border-gray-300 rounded-lg cursor-pointer transition-colors duration-150 hover:bg-gray-50 hover:border-gray-400',
  triggerOpen:  'bg-gray-50 border-gray-500',
  placeholder:  'text-gray-400 font-normal',
  selectedText: 'text-gray-900',
  icon:         'w-4 h-4 text-gray-500 transition-transform duration-200 shrink-0',
  item:         'flex items-center justify-between gap-2 w-full px-3 py-2 text-sm text-gray-700 bg-transparent border-none rounded-md cursor-pointer text-left transition-colors duration-150 hover:enabled:bg-gray-100 disabled:opacity-45 disabled:cursor-not-allowed',
  itemActive:   'text-gray-900 font-medium',
  checkIcon:    'w-4 h-4 text-blue-500 shrink-0',
  divider:      'border-none border-t border-gray-200 my-1',
}

interface SelectItemProps {
  children: React.ReactNode
  value: string
  disabled?: boolean
}

export const SelectItem = ({ children, value, disabled }: SelectItemProps) => {
  const ctx = useContext(SelectContext)
  const isSelected = value === ctx?.selectedValue

  return (
    <button
      className={classNames(styles.item, isSelected && styles.itemActive)}
      onClick={() => ctx?.select(value, children)}
      disabled={disabled}
    >
      {children}
      {isSelected && <FiCheck className={styles.checkIcon} />}
    </button>
  )
}

export const SelectDivider = () => <hr className={styles.divider} />

interface SelectProps {
  value: string | null | undefined
  onChange?: (value: string) => void
  placeholder?: string
  children: React.ReactNode
}

const Select = ({ value, onChange, placeholder = 'Select...', children }: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedLabel, setSelectedLabel] = useState<React.ReactNode>(null)
  const ref = useRef<HTMLDivElement>(null)

  const select = (val: string, label: React.ReactNode) => {
    setSelectedLabel(label)
    onChange?.(val)
    setIsOpen(false)
  }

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
    <SelectContext.Provider value={{ select, selectedValue: value }}>
      <div className={styles.wrapper} ref={ref}>
        <button
          className={classNames(styles.trigger, isOpen && styles.triggerOpen)}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={selectedLabel ? styles.selectedText : styles.placeholder}>
            {selectedLabel ?? placeholder}
          </span>
          <FiChevronDown className={classNames(styles.icon, isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          <Panel className="w-full">
            {children}
          </Panel>
        )}
      </div>
    </SelectContext.Provider>
  )
}

export default Select
