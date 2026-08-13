import { Provider, createStore } from 'jotai'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { payrollPage } from '../../content/pages/payroll'
import { DocumentPage } from './DocumentPage'

describe('DocumentPage', () => {
  it('renders the page hierarchy, guidance, and product media', () => {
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
    const loadingStates = screen.getAllByRole('status')
    expect(loadingStates).toHaveLength(9)
    expect(loadingStates[0]).toHaveTextContent('Loading Salary structure form in HrtmPay')
    expect(screen.getByRole('img', { name: 'Salary structure form in HrtmPay' })).toHaveAttribute(
      'src',
      'https://frappe.io/files/salary-structureb0489a.webp',
    )
    expect(screen.getByLabelText('Payroll entry walkthrough')).toHaveAttribute(
      'src',
      'https://frappe.io/files/payroll-entry.mp4',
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
