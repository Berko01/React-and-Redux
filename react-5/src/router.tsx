import { createBrowserRouter, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import ButtonPage from './pages/ButtonPage'
import AccordionPage from './pages/AccordionPage'
import DropdownPage from './pages/DropdownPage'
import SelectPage from './pages/SelectPage'
import ModalPage from './pages/ModalPage'
import TablePage from './pages/TablePage'
import CounterPage from './pages/CounterPage'
import ListsPage from './pages/ListsPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/button" replace /> },
      { path: 'button',     element: <ButtonPage /> },
      { path: 'accordion',  element: <AccordionPage /> },
      { path: 'dropdown',   element: <DropdownPage /> },
      { path: 'select',     element: <SelectPage /> },
      { path: 'modal',      element: <ModalPage /> },
      { path: 'table',      element: <TablePage /> },
      { path: 'counter',    element: <CounterPage /> },
      { path: 'lists',      element: <ListsPage /> },
    ],
  },
])

export default router
