import * as Y from 'yup'

import { Maybe } from './'

export type Form = IFormSection[]

export type FormSection = 'fields' | 'terms' | 'document_verification' | 'request_information'

export type FormField = 'text' | 'email' | 'date' | 'phone' | 'currency' | 'address_autocomplete'

export interface IFormValues {
  [key: string]: string
}

export interface IFormSchema {
  [key: string]: Y.StringSchema<string, object>
}

export interface IFormSection {
  sectionId: number
  title: string
  type: FormSection
  label: string
  step: number
  subtext?: Maybe<string>
  fields?: IFormFields[][]
  onSubmitText?: string
  nextSectionId?: number
}

export interface IFormFields {
  name: string
  label: string
  type: FormField
  validation: Y.StringSchema<string, object>
  optional?: Maybe<boolean>
  mask?: string
  disabled?: boolean
}
