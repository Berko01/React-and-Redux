import { NavLink, Outlet } from 'react-router-dom'
import Sidebar, { SidebarItem, SidebarSection } from '../components/Sidebar'
import { FiLayers, FiToggleLeft, FiList, FiChevronDown, FiSquare, FiGrid, FiPlusCircle } from 'react-icons/fi'

const navItems = [
  { to: '/button',    label: 'Button',    icon: <FiLayers /> },
  { to: '/accordion', label: 'Accordion', icon: <FiList /> },
  { to: '/dropdown',  label: 'Dropdown',  icon: <FiChevronDown /> },
  { to: '/select',    label: 'Select',    icon: <FiToggleLeft /> },
  { to: '/modal',     label: 'Modal',     icon: <FiSquare /> },
  { to: '/table',     label: 'Table',     icon: <FiGrid /> },
  { to: '/counter',   label: 'Counter',   icon: <FiPlusCircle /> },
  { to: '/lists',     label: 'Lists',     icon: <FiList /> },
]

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar className="fixed left-0 top-0 h-screen">
        <SidebarSection label="Components">
          {navItems.map(({ to, label, icon }) => (
            <NavLink key={to} to={to}>
              {({ isActive }) => (
                <SidebarItem icon={icon} active={isActive}>
                  {label}
                </SidebarItem>
              )}
            </NavLink>
          ))}
        </SidebarSection>

      </Sidebar>

      <main className="ml-64 flex-1 h-full overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
