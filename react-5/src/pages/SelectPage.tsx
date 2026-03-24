import { useState } from 'react'
import Select, { SelectItem, SelectDivider } from '../components/Select'

const SelectPage = () => {
  const [role, setRole] = useState<string | null>(null)
  const [language, setLanguage] = useState<string | null>(null)

  return (
    <div className="flex items-center justify-center min-h-full p-8">
      <div className="flex flex-col gap-6 bg-white border border-gray-100 rounded-2xl shadow-sm p-10 w-full max-w-xs">
        <h1 className="text-[1.1rem] font-semibold text-gray-800">Select</h1>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-medium text-gray-500">Role</label>
          <Select value={role} onChange={setRole} placeholder="Select a role...">
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="editor">Editor</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
            <SelectDivider />
            <SelectItem value="super-admin" disabled>Super Admin</SelectItem>
          </Select>
          {role && <p className="text-[0.8rem] text-gray-500">Selected: <strong>{role}</strong></p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-medium text-gray-500">Language</label>
          <Select value={language} onChange={setLanguage} placeholder="Select a language...">
            <SelectItem value="tr">Türkçe</SelectItem>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="de">Deutsch</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
          </Select>
          {language && <p className="text-[0.8rem] text-gray-500">Selected: <strong>{language}</strong></p>}
        </div>
      </div>
    </div>
  )
}

export default SelectPage
