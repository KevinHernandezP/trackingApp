import type { ThemeConfig } from './theme.types'

export const themes: Record<number, ThemeConfig> = {
  1: {
    id: 1,
    name: 'Corporate',

    title: 'Bienvenido al Portal Corporativo',
    subtitle: 'Captura tu nombre para continuar',

    primaryColor: 'bg-blue-600',
    secondaryColor: 'bg-blue-100',
    textColor: 'text-gray-900',

    buttonColor: 'bg-blue-600 hover:bg-blue-700',

    logo:
      'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  },

  2: {
    id: 2,
    name: 'Gaming',

    title: 'Modo Gamer Activado',
    subtitle: 'Ingresa tu gamer tag',

    primaryColor: 'bg-purple-700',
    secondaryColor: 'bg-black',
    textColor: 'text-green-400',

    buttonColor: 'bg-purple-700 hover:bg-purple-800',

    logo:
      'https://cdn-icons-png.flaticon.com/512/686/686589.png',
  },

  3: {
    id: 3,
    name: 'Fintech',

    title: 'Bienvenido a Fintech Experience',
    subtitle: 'Ingresa tus datos',

    primaryColor: 'bg-emerald-600',
    secondaryColor: 'bg-emerald-100',
    textColor: 'text-gray-800',

    buttonColor: 'bg-emerald-600 hover:bg-emerald-700',

    logo:
      'https://cdn-icons-png.flaticon.com/512/2489/2489756.png',
  },
}