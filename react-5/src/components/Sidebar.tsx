import classNames from 'classnames'
import React from 'react'

const styles = {
  sidebar:    'flex flex-col w-64 h-full bg-white border-r border-gray-200 py-4',
  section:    'flex flex-col gap-0.5 px-3',
  label:      'px-3 mb-1 text-[0.7rem] font-semibold uppercase tracking-wider text-gray-400',
  item:       'flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-gray-600 rounded-lg cursor-pointer transition-colors duration-150 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-45 disabled:cursor-not-allowed',
  itemActive: 'bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700',
  itemIcon:   'shrink-0 w-4 h-4',
  divider:    'border-none border-t border-gray-200 mx-3 my-2',
}

interface SidebarItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  active?: boolean
}

export const SidebarItem = ({ children, icon, active, disabled, onClick, className, ...props }: SidebarItemProps) => {
  return (
    <button
      className={classNames(styles.item, active && styles.itemActive, className)}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {icon && <span className={styles.itemIcon}>{icon}</span>}
      {children}
    </button>
  )
}

interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
}

export const SidebarSection = ({ children, label, className, ...props }: SidebarSectionProps) => {
  return (
    <div className={classNames(styles.section, className)} {...props}>
      {label && <span className={styles.label}>{label}</span>}
      {children}
    </div>
  )
}

export const SidebarDivider = () => <hr className={styles.divider} />

const Sidebar = ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => {
  return (
    <aside className={classNames(styles.sidebar, className)} {...props}>
      {children}
    </aside>
  )
}

export default Sidebar
