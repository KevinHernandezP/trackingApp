import {
  render,
  screen,
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import { NameForm } from '../components/NameForm'

const mockTheme = {
  id: 1,
  name: 'Corporate',

  title: 'Test',
  subtitle: 'Test',

  primaryColor: '',
  secondaryColor: '',
  textColor: '',

  buttonColor: 'bg-blue-600',

  logo: '',
}

describe('NameForm', () => {
  it('should display modal with user name', async () => {
    const user = userEvent.setup()

    render(<NameForm theme={mockTheme} />)

    const input =
      screen.getByPlaceholderText(
        'Escribe tu nombre'
      )

    await user.type(input, 'Carlos')

    const button =
      screen.getByRole('button', {
        name: /mostrar nombre/i,
      })

    await user.click(button)

    expect(
      screen.getByText('Carlos')
    ).toBeInTheDocument()
  })
})