import { useState } from 'react'

export const useUser = () => {
  const [name, setName] = useState('')

  const updateName = (value: string) => {
    setName(value)
  }

  return {
    name,
    updateName,
  }
}