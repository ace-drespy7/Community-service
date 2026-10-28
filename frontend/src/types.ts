export type ServiceType = 'Hands-on' | 'Hands-on only' | 'Project only' | 'Other'
export type AvailabilityStatus = 'AVAILABLE' | 'ALMOST_FULL' | 'FULL' | 'INFORMATION_UNAVAILABLE'
export type Role = 'student' | 'admin'
export type RegistrationStatus = 'confirmed' | 'cancelled'

export interface Site {
  id: string
  organization_name: string
  location: string
  phone_numbers?: string
  email?: string
  student_capacity: number | null
  service_type?: string
  notes?: string
  students_registered: number
  created_at?: string
  updated_at?: string
}

export interface Profile {
  id: string
  full_name: string
  student_id: string
  email: string
  password: string
  role: Role
  created_at: string
}

export interface Registration {
  id: string
  student_id: string
  site_id: string
  status: RegistrationStatus
  created_at: string
  updated_at: string
}
