import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { MarkdownArticle } from './MarkdownArticle'

const renderArticle = (content: string) =>
  render(
    <MemoryRouter>
      <MarkdownArticle content={content} pageSlug="payroll" />
    </MemoryRouter>,
  )

describe('MarkdownArticle media', () => {
  it('resolves official relative file assets through the remote documentation host', () => {
    renderArticle('![Payroll screen](/files/Payroll screen.png)')

    const image = screen.getByRole('img', { name: 'Payroll screen' })
    expect(image).toHaveAttribute('src', 'https://docs.frappe.io/files/Payroll%20screen.png')
    fireEvent.load(image)
    expect(screen.queryByText('Placeholder for asset here')).not.toBeInTheDocument()
  })

  it('uses a labeled placeholder for inaccessible private source media', () => {
    renderArticle('![Checkin record](/private/files/employee-checkin.png)')

    expect(screen.getByText('Placeholder for asset here')).toBeInTheDocument()
    expect(screen.getByText('Checkin record')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
