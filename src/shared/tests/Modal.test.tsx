import { render, screen } from '@testing-library/react'

import { Modal } from '../components/Modal'

describe('Modal', () => {
  it('should render content when open', () => {
    render(
      <Modal
        isOpen={true}
        onClose={() => {}}
      >
        <p>Modal Content</p>
      </Modal>
    )

    expect(
      screen.getByText('Modal Content')
    ).toBeInTheDocument()
  })

  it('should not render when closed', () => {
    render(
      <Modal
        isOpen={false}
        onClose={() => {}}
      >
        <p>Hidden Content</p>
      </Modal>
    )

    expect(
      screen.queryByText('Hidden Content')
    ).not.toBeInTheDocument()
  })
})