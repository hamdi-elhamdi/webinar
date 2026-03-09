export interface DemoRequest {
  name: string
  email: string
  restaurant_name: string
  phone?: string
}

export interface DemoResponse {
  id: number
  name: string
  email: string
  restaurant_name: string
  phone: string | null
  contacted: boolean
  created_at: string
}
