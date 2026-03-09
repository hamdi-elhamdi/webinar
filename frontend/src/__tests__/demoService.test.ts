import { submitDemoRequest } from '../services/demoService'
import { ApiError } from '../services/api'

// Mock global fetch so no real HTTP requests are made.
const mockFetch = jest.fn()
global.fetch = mockFetch

describe('submitDemoRequest', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('calls the correct endpoint with POST method', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: 1,
        name: 'Jean',
        email: 'jean@bistro.fr',
        restaurant_name: 'Bistro',
        phone: null,
        contacted: false,
        created_at: '2024-01-01T00:00:00Z',
      }),
    })

    const result = await submitDemoRequest({
      name: 'Jean',
      email: 'jean@bistro.fr',
      restaurant_name: 'Bistro',
    })

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/demo/'),
      expect.objectContaining({ method: 'POST' }),
    )
    expect(result.id).toBe(1)
  })

  it('throws ApiError with status 409 on duplicate email', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 409,
      json: async () => ({ detail: 'Un compte avec cet email existe déjà.' }),
    })

    await expect(
      submitDemoRequest({
        name: 'Jean',
        email: 'jean@bistro.fr',
        restaurant_name: 'Bistro',
      }),
    ).rejects.toThrow(ApiError)
  })

  it('includes the request body serialized as JSON', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: 2,
        name: 'Marie',
        email: 'marie@cafe.fr',
        restaurant_name: 'Le Café',
        phone: '0612345678',
        contacted: false,
        created_at: '2024-01-02T00:00:00Z',
      }),
    })

    await submitDemoRequest({
      name: 'Marie',
      email: 'marie@cafe.fr',
      restaurant_name: 'Le Café',
      phone: '0612345678',
    })

    const [, init] = mockFetch.mock.calls[0] as [string, RequestInit]
    expect(init.body).toBe(
      JSON.stringify({
        name: 'Marie',
        email: 'marie@cafe.fr',
        restaurant_name: 'Le Café',
        phone: '0612345678',
      }),
    )
  })

  it('throws ApiError with the correct status for non-ok responses', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ detail: 'Internal Server Error' }),
    })

    let thrownError: unknown
    try {
      await submitDemoRequest({
        name: 'Jean',
        email: 'jean@bistro.fr',
        restaurant_name: 'Bistro',
      })
    } catch (err) {
      thrownError = err
    }

    expect(thrownError).toBeInstanceOf(ApiError)
    expect((thrownError as ApiError).status).toBe(500)
  })
})
