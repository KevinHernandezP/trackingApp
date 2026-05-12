import { themes } from './theme.config'

export const getThemeByNum = (num: number) => {
  return themes[num] || themes[1]
}