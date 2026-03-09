import { apiFetch } from './api'
import type { DemoRequest, DemoResponse } from '../types/demo'

export async function submitDemoRequest(
  data: DemoRequest,
): Promise<DemoResponse> {
  return apiFetch<DemoResponse>('/api/v1/demo/', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
