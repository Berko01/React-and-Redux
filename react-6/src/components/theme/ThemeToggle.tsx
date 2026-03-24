import { FiMoon, FiSun } from 'react-icons/fi'
import IconButton from '@/components/ui/IconButton'
import { useTheme } from './useTheme'

const ThemeToggle = () => {
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const Icon = isDark ? FiSun : FiMoon
  const label = isDark ? 'Koyu tema aktif. Aydinlik moda gec' : 'Aydinlik tema aktif. Karanlik moda gec'

  return (
    <IconButton
      onClick={toggleTheme}
      pressed={isDark}
      aria-label={label}
      title={label}
    >
      <Icon className="h-4 w-4" />
    </IconButton>
  )
}

export default ThemeToggle
