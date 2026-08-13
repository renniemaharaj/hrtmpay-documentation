import { Provider, createStore } from 'jotai'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { DocumentationRoutes } from './DocumentationRouter'

function CurrentLocation() {
  const location = useLocation()
  return <output data-testid="location">{`${location.pathname}${location.hash}`}</output>
}

function renderApp() {
  return render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={['/payroll']}>
        <DocumentationRoutes />
        <CurrentLocation />
      </MemoryRouter>
    </Provider>,
  )
}

describe('App', () => {
  it('uses both search triggers to open the same search dialog', async () => {
    const user = userEvent.setup()
    renderApp()
    const searchTriggers = screen.getAllByRole('button', { name: 'Search documentation' })

    expect(searchTriggers).toHaveLength(2)

    for (const trigger of searchTriggers) {
      await user.click(trigger)
      expect(screen.getByRole('dialog', { name: 'Search documentation' })).toBeInTheDocument()
      await user.keyboard('{Escape}')
    }
  })

  it('opens search with the keyboard, filters real content, and navigates to it', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.keyboard('{Control>}k{/Control}')
    const query = screen.getByRole('textbox', { name: 'Search query' })
    await user.type(query, 'income tax slabs')
    await user.click(screen.getByRole('button', { name: /Configure income tax slabs/i }))

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Payroll tax and reports' }),
      ).toBeInTheDocument()
    })
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/payroll-tax-and-reports#configure-income-tax-slabs',
    )
  })

  it('switches theme and persists the choice', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: 'Use dark theme' }))

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('hr-docs-theme')).toBe('dark')
  })
})
