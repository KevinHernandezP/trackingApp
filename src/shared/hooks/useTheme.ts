import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { getThemeByNum } from '@/themes/theme.mapper'

export const useTheme = () => {
  const [searchParams] = useSearchParams()

  const num = Number(searchParams.get('num')) || 1

  const theme = useMemo(() => {
    return getThemeByNum(num)
  }, [num])

  return {
    theme,
    currentThemeNumber: num,
  }
}