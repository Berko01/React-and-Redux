import { useState, cloneElement, isValidElement } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import classNames from 'classnames'
import React from 'react'

const styles = {
  item:    'border border-gray-200 rounded-xl overflow-hidden bg-white',
  header:  'w-full flex items-center justify-between px-5 py-4 bg-transparent border-none cursor-pointer text-[0.95rem] font-medium text-gray-900 text-left transition-colors duration-150 hover:bg-gray-50',
  icon:    'shrink-0 w-4 h-4 text-gray-500 transition-transform duration-250',
  body:    'grid transition-[grid-template-rows] duration-250 ease-in-out',
  content: 'overflow-hidden px-5 text-sm text-gray-600 leading-relaxed transition-[padding] duration-250',
}

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
  isOpen?: boolean
  onToggle?: () => void
}

export const AccordionItem = ({ title, children, isOpen, onToggle }: AccordionItemProps) => {
  return (
    <div className={styles.item}>
      <button className={styles.header} onClick={onToggle}>
        <span>{title}</span>
        <FiChevronDown className={classNames(styles.icon, isOpen && 'rotate-180')} />
      </button>

      <div className={classNames(styles.body, isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <div className={classNames(styles.content, isOpen ? 'pb-4' : 'pb-0')}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

interface AccordionProps {
  children: React.ReactNode
  allowMultiple?: boolean
}

const Accordion = ({ children, allowMultiple = false }: AccordionProps) => {
  const items = Array.isArray(children) ? children : [children]

  const [openIndexes, setOpenIndexes] = useState<number[]>(() => {
    const defaults = items.reduce<number[]>((acc, child, index) => {
      if (isValidElement<AccordionItemProps>(child) && child.props.defaultOpen) acc.push(index)
      return acc
    }, [])
    return allowMultiple ? defaults : defaults.slice(0, 1)
  })

  const handleToggle = (index: number) => {
    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      )
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]))
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((child, index) =>
        isValidElement<AccordionItemProps>(child)
          ? cloneElement(child, {
              isOpen: openIndexes.includes(index),
              onToggle: () => handleToggle(index),
            })
          : null
      )}
    </div>
  )
}

export default Accordion
