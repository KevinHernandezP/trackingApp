import type {
  InputMethod,
  NameDisplayedEvent,
  NameInputEvent,
  ThemeLoadedEvent,
} from './types'

export const analyticsEvents = {
  nameInput: (
    method: InputMethod
  ): NameInputEvent => ({
    event: 'name_input',
    method,
  }),

  nameDisplayed: (): NameDisplayedEvent => ({
    event: 'name_displayed',
  }),

  themeLoaded: (
    num: number
  ): ThemeLoadedEvent => ({
    event: 'theme_loaded',
    num,
  }),
}