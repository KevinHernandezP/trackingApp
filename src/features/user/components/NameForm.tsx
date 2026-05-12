import { useState } from 'react'

import { AnalyticsService } from '@/analytics/analytics.service'
import { analyticsEvents } from '@/analytics/events'
import { Button } from '@/shared/components/Button'
import { Modal } from '@/shared/components/Modal'
import type { ThemeConfig } from '@/themes/theme.types'

import { NameCard } from './NameCard'
import { NameInput } from './NameInput'

interface Props {
  theme: ThemeConfig
}

export const NameForm = ({ theme }: Props) => {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleNameChange = (value: string) => {
    setName(value)
    AnalyticsService.track(analyticsEvents.nameInput('manual'))
  }

  const handleSubmit = () => {
    if (!name.trim()) return
    setSubmittedName(name)
    setIsModalOpen(true)
    AnalyticsService.track(analyticsEvents.nameDisplayed())
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <NameInput
          value={name}
          onChange={handleNameChange}
          placeholder="Escribe tu nombre"
        />
        <Button
          onClick={handleSubmit}
          disabled={!name.trim()}
          className={theme.buttonColor}
        >
          Mostrar nombre
        </Button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <NameCard name={submittedName} />
      </Modal>
    </>
  )
}
