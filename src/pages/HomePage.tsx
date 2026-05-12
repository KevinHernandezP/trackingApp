import { useEffect } from 'react'

import { MainLayout } from '@/app/layouts/MainLayout'
import { AnalyticsService } from '@/analytics/analytics.service'
import { analyticsEvents } from '@/analytics/events'
import { NameForm } from '@/features/user/components/NameForm'
import { useTheme } from '@/shared/hooks/useTheme'

export const HomePage = () => {
  const { theme, currentThemeNumber } = useTheme()

  useEffect(() => {
    AnalyticsService.track(analyticsEvents.themeLoaded(currentThemeNumber))
  }, [currentThemeNumber])

  return (
    <MainLayout theme={theme}>
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5 sm:p-10">
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-50 p-2 shadow-sm ring-1 ring-black/5">
            <img
              src={theme.logo}
              alt={theme.name}
              className="h-14 w-14 object-contain"
            />
          </div>

          <div className="space-y-1 text-center">
            <h1 className={`text-2xl font-bold tracking-tight sm:text-3xl ${theme.textColor}`}>
              {theme.title}
            </h1>
            <p className="text-sm text-gray-500">{theme.subtitle}</p>
          </div>
        </div>

        <NameForm theme={theme} />

        <div className="mt-8 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 ring-1 ring-black/5">
          <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
            Tema activo
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm ring-1 ring-black/10">
            {theme.name} · #{currentThemeNumber}
          </span>
        </div>
      </div>
    </MainLayout>
  )
}
