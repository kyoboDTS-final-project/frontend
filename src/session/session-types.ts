export type AdminProfile = {
  id: number
  name: string
  email: string
}

export type Organization = {
  id: number
  name: string
  superAdminId: number
}
