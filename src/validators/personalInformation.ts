import * as Y from 'yup'
import AddressFields from '../constants/addressFields'
import { dateValidation } from '../utils/helpers'

const nameValidation = (value?: string) => (!!value ? value?.trim()?.length > 0 : true)

export const topSectionSchema = Y.object().shape({
  firstName: Y.string()
    .trim()
    .test('has characters', 'Please enter valid first name', nameValidation)
    .matches(/^[A-Za-z ]*$/, 'Please enter first name')
    .required('Please enter first name'),
  middleName: Y.string()
    .trim()
    .test('has characters', 'Please enter valid middle name', nameValidation)
    .matches(/^[A-Za-z ]*$/, 'Please enter middle name'),
  lastName: Y.string()
    .trim()
    .test('has characters', 'Please enter valid last name', nameValidation)
    .matches(/^[A-Za-z ]*$/, 'Please enter last name')
    .required('Please enter last name'),
  dateOfBirth: Y.string().trim().min(10).max(10).test('Valid date', 'Invalid date', dateValidation),
})

export const bottomSectionSchema = Y.object().shape({
  emailValidationError: Y.boolean(),
  phoneValidationError: Y.boolean(),
  email: Y.string()
    .trim()
    .email('Invalid email.')
    .required('Please enter email')
    .when('emailValidationError', {
      is: true,
      then: Y.string()
        .trim()
        .test('Non-unique email', 'A user with this email already exists', (_) => {
          return false
        }),
    }),
  phoneNumber: Y.string()
    .trim()
    .matches(
      /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
      'Please enter a valid phone number',
    )
    .required('Please enter phone number')
    .when('phoneValidationError', {
      is: true,
      then: Y.string()
        .trim()
        .test('Non-unique phone', 'A user with this phone number already exists', (_) => false),
    }),
  [AddressFields.ADDRESS_LINE_1]: Y.string().trim().required('Address is required'),
  [AddressFields.CITY]: Y.string().trim().required('City is required'),
  [AddressFields.STATE]: Y.string().trim().required('State is required'),
  [AddressFields.ZIP]: Y.string().trim().max(5).min(5).required('Zip code is required'),
})
