import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import DemoFormSection from '../sections/DemoFormSection'

// Mock the demoService module so no real HTTP calls are made.
jest.mock('../services/demoService', () => ({
  submitDemoRequest: jest.fn(),
}))

import { submitDemoRequest } from '../services/demoService'
const mockSubmit = submitDemoRequest as jest.MockedFunction<typeof submitDemoRequest>

describe('DemoFormSection', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders the form with all required fields', () => {
    render(<DemoFormSection />)

    // Labels in the actual component: "Nom complet", "Email professionnel", "Nom du restaurant"
    expect(screen.getByLabelText(/nom complet/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email professionnel/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/nom du restaurant/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /demander une démo/i }),
    ).toBeInTheDocument()
  })

  it('shows success message after successful submission', async () => {
    mockSubmit.mockResolvedValueOnce({
      id: 1,
      name: 'Jean',
      email: 'jean@bistro.fr',
      restaurant_name: 'Bistro',
      phone: null,
      contacted: false,
      created_at: '2024-01-01T00:00:00Z',
    })

    render(<DemoFormSection />)

    fireEvent.change(screen.getByLabelText(/nom complet/i), {
      target: { value: 'Jean Dupont' },
    })
    fireEvent.change(screen.getByLabelText(/email professionnel/i), {
      target: { value: 'jean@bistro.fr' },
    })
    fireEvent.change(screen.getByLabelText(/nom du restaurant/i), {
      target: { value: 'Le Bistro' },
    })

    fireEvent.click(screen.getByRole('button', { name: /demander une démo/i }))

    // The component renders "✅ Demande envoyée ! Nous vous contactons sous 24h."
    await waitFor(() => {
      expect(screen.getByText(/demande envoyée/i)).toBeInTheDocument()
    })
  })

  it('shows error message for duplicate email (409)', async () => {
    const { ApiError } = await import('../services/api')
    mockSubmit.mockRejectedValueOnce(new ApiError(409, 'duplicate'))

    render(<DemoFormSection />)

    fireEvent.change(screen.getByLabelText(/nom complet/i), {
      target: { value: 'Jean' },
    })
    fireEvent.change(screen.getByLabelText(/email professionnel/i), {
      target: { value: 'jean@bistro.fr' },
    })
    fireEvent.change(screen.getByLabelText(/nom du restaurant/i), {
      target: { value: 'Bistro' },
    })

    fireEvent.click(screen.getByRole('button', { name: /demander une démo/i }))

    // The component sets errorMessage to "Cet email est déjà enregistré." on 409
    await waitFor(() => {
      expect(screen.getByText(/déjà enregistré/i)).toBeInTheDocument()
    })
  })
})
