import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { NameInput } from '../components/NameInput'

describe('NameInput', () => {
  it('should render input correctly', () => {
    render(
      <NameInput
        value=""
        onChange={() => {}}
      />
    )

    expect(
      screen.getByRole('textbox')
    ).toBeInTheDocument()
  })

  it('should call onChange when typing', async () => {
    const user = userEvent.setup()

    const onChange = vi.fn()

    render(
      <NameInput
        value=""
        onChange={onChange}
      />
    )

    const input = screen.getByRole('textbox')

    await user.type(input, 'Juan')

    expect(onChange).toHaveBeenCalled()
  })
})