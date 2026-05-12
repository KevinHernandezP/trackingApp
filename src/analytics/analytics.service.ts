import './dataLayer'

import type { AnalyticsEvent } from './types'

export class AnalyticsService {
  static track(event: AnalyticsEvent) {
    window.dataLayer.push(event)

    console.log(
      '%c Analytics Event',
      'color: green; font-weight: bold;',
      event
    )
  }
}