import type { ReactNode } from 'react'

import type { ThemeConfig } from '@/themes/theme.types'

interface Props {
  children: ReactNode
  theme: ThemeConfig
}

export const MainLayout = ({ children, theme }: Props) => {
  return (
    <main className={`min-h-screen transition-colors duration-500 ${theme.secondaryColor}`}>
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </div>
    </main>
  )
}
