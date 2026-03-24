import Dropdown, { DropdownItem, DropdownDivider } from '../components/Dropdown'
import { FiEdit2, FiTrash2, FiDownload, FiEye } from 'react-icons/fi'

const DropdownPage = () => {
  return (
    <div className="flex items-center justify-center min-h-full p-8">
      <div className="flex flex-col gap-6 bg-white border border-gray-100 rounded-2xl shadow-sm p-10 w-full max-w-sm">
        <h1 className="text-[1.1rem] font-semibold text-gray-800">Dropdown</h1>

        <div className="flex flex-wrap gap-4">
          <Dropdown label="Actions">
            <DropdownItem icon={<FiEye />}      onClick={() => alert('View')}>View</DropdownItem>
            <DropdownItem icon={<FiEdit2 />}    onClick={() => alert('Edit')}>Edit</DropdownItem>
            <DropdownItem icon={<FiDownload />} onClick={() => alert('Download')}>Download</DropdownItem>
            <DropdownDivider />
            <DropdownItem icon={<FiTrash2 />}   onClick={() => alert('Delete')}>Delete</DropdownItem>
          </Dropdown>

          <Dropdown label="Options">
            <DropdownItem onClick={() => alert('Profile')}>Profile</DropdownItem>
            <DropdownItem onClick={() => alert('Settings')}>Settings</DropdownItem>
            <DropdownDivider />
            <DropdownItem disabled>Admin Panel</DropdownItem>
          </Dropdown>
        </div>
      </div>
    </div>
  )
}

export default DropdownPage
