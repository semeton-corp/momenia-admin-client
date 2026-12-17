import { apiClient } from "@/api/http-client"

export type InvitationTemplateDurationUnit = "day" | "week" | "month" | "year"

export type InvitationTemplateDuration = {
  id: string
  duration: number
  unit: InvitationTemplateDurationUnit
  price: string
  isActive: boolean
}

export type InvitationTemplateDurationPayload = {
  duration: number
  unit: InvitationTemplateDurationUnit
  price: string
  isActive: boolean
}

export function getInvitationTemplateDurations() {
  return apiClient.get<{ data: InvitationTemplateDuration[] }>("/api/v1/invitation-template-durations").then((response) => response.data)
}

export function getInvitationTemplateDurationById(id: string) {
  return apiClient.get<InvitationTemplateDuration>(`/api/v1/invitation-template-durations/${id}`)
}

export function createInvitationTemplateDuration(payload: InvitationTemplateDurationPayload, key: string) {
  return apiClient.post<InvitationTemplateDuration>("/api/v1/invitation-template-durations", payload, { headers: { "x-idempotency-key": key } })
}

export function updateInvitationTemplateDuration(id: string, payload: InvitationTemplateDurationPayload) {
  return apiClient.put<InvitationTemplateDuration>(`/api/v1/invitation-template-durations/${id}`, payload)
}

export function deleteInvitationTemplateDuration(id: string) {
  return apiClient.delete(`/api/v1/invitation-template-durations/${id}`)
}
