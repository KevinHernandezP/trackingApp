import { AnalyticsService } from '../analytics.service'

describe('AnalyticsService', () => {
  beforeEach(() => {
    window.dataLayer = []
  })

  it('should push event to dataLayer', () => {
    const event = {
      event: 'test_event',
    }

    AnalyticsService.track(event as never)

    expect(window.dataLayer).toHaveLength(1)

    expect(window.dataLayer[0]).toEqual(event)
  })
})