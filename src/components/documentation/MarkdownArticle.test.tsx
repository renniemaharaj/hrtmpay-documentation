import { fireEvent, render, screen } from '@testing-library/react'
import { MarkdownArticle } from './MarkdownArticle'

describe('MarkdownArticle media', () => {
  it('resolves official relative file assets through the remote documentation host', () => {
    render(
      <MarkdownArticle content="![Payroll screen](/files/Payroll screen.png)" pageSlug="payroll" />,
    )

    const image = screen.getByRole('img', { name: 'Payroll screen' })
    expect(image).toHaveAttribute('src', 'https://docs.frappe.io/files/Payroll%20screen.png')
    fireEvent.load(image)
    expect(screen.queryByText('Placeholder for asset here')).not.toBeInTheDocument()
  })

  it('uses a labeled placeholder for inaccessible private source media', () => {
    render(
      <MarkdownArticle
        content="![Checkin record](/private/files/employee-checkin.png)"
        pageSlug="payroll"
      />,
    )

    expect(screen.getByText('Placeholder for asset here')).toBeInTheDocument()
    expect(screen.getByText('Checkin record')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
