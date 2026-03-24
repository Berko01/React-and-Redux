import React from 'react'
import classNames from 'classnames'
import { FiChevronDown } from 'react-icons/fi'
import Collapsible from './Collapsible'

interface ExpandableItemProps {
  isOpen: boolean
  onToggle: () => void
  header: React.ReactNode
  children: React.ReactNode
  actions?: React.ReactNode
  size?: 'sm' | 'md'
}

const sizes = {
  md: {
    wrapper: 'rounded-xl border-border bg-card',
    button:  'px-5 py-4',
    divider: 'border-t border-border',
  },
  sm: {
    wrapper: 'rounded-lg border-border bg-muted/50',
    button:  'px-4 py-2.5',
    divider: '',
  },
}

const ExpandableItem = ({ isOpen, onToggle, header, children, actions, size = 'md' }: ExpandableItemProps) => {
  const s = sizes[size]

  return (
    <div className={classNames('border overflow-hidden', s.wrapper)}>
      <div className="flex items-center">
        <button
          type="button"
          onClick={onToggle}
          className={classNames(
            'flex-1 flex items-center justify-between gap-2 min-w-0',
            'hover:bg-accent/70 transition-colors cursor-pointer',
            s.button
          )}
        >
          <div className="flex-1 min-w-0">{header}</div>
          <FiChevronDown
            className={classNames(
              'shrink-0 w-4 h-4 text-muted-foreground transition-transform duration-300',
              isOpen && 'rotate-180'
            )}
          />
        </button>
        {actions && (
          <div className={classNames('flex items-center shrink-0', s.button)}>
            {actions}
          </div>
        )}
      </div>

      <Collapsible open={isOpen}>
        <div className={s.divider}>{children}</div>
      </Collapsible>
    </div>
  )
}

export default ExpandableItem
