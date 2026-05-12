export type InputMethod = 'manual' | 'voice'

export interface NameInputEvent {
  event: 'name_input'
  method: InputMethod
}

export interface NameDisplayedEvent {
  event: 'name_displayed'
}

export interface ThemeLoadedEvent {
  event: 'theme_loaded'
  num: number
}

export type AnalyticsEvent =
  | NameInputEvent
  | NameDisplayedEvent
  | ThemeLoadedEvent