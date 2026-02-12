export interface RegistrationExtra {
  [key: string]: any
}

export interface RegistrationForm {
  name: string
  email: string
  organization_name: string
  full_name: string
  mobile_number: string
  domain_name: string
  extra: RegistrationExtra
}
