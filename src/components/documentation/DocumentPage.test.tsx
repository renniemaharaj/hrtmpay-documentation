import { Provider, createStore } from 'jotai'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { payrollPage } from '../../content/pages/payroll'
import { DocumentPage } from './DocumentPage'

describe('DocumentPage', () => {
  it('renders the page hierarchy, guidance, and product images', () => {
    render(
      <Provider store={createStore()}>
        <DocumentPage page={payrollPage} pageSlug="payroll" />
      </Provider>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Payroll' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Create salary structures' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Before you submit')).toBeInTheDocument()
    expect(screen.getByAltText('Salary structure form in Frappe HR')).toHaveAttribute(
      'src',
      '/assets/salary-structure.webp',
    )
  })

  it('copies the current page link and confirms completion', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

    render(<DocumentPage page={payrollPage} pageSlug="payroll" />)
    await user.click(screen.getByRole('button', { name: 'Copy link' }))

    expect(writeText).toHaveBeenCalledWith(window.location.href)
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument()
  })
})
