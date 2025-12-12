import { FormikProps } from 'formik'
import React, { useContext, useRef, useState } from 'react'
import AddressFields from '../../constants/addressFields'
import { exampleApplicants, experianUsers } from '../../constants/exampleApplicants'
import { ApplicationContext } from '../../contexts/ApplicationContext'

import { IFormValues } from '../../types'

import AutoCompleteApplicantResults from '../molecules/AutoCompleteApplicantResults'

interface IAutoCompleteApplicantProps {
  formikBag: FormikProps<IFormValues>
  placeholder: string
  hasError?: boolean
}

const AutoCompleteApplicant: React.FC<IAutoCompleteApplicantProps> = ({
  formikBag,
  placeholder,
  hasError,
}) => {
  const { setFormData } = useContext(ApplicationContext)
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false)
  const mousedownOnSuggestionRef = useRef<boolean>(false)

  const handleChange = (value: string) => {
    formikBag.setFieldValue('firstName', value)
    setShowSuggestions(!!value)
  }

  const handleSelect = (suggestion: Record<string, string>) => {
    setTimeout(() => {
      //Required for onBlur to not get called when clicking suggestion
      mousedownOnSuggestionRef.current = false
    })
    formikBag.setValues({
      ...formikBag.values,
      firstName: suggestion?.firstName,
      middleName: suggestion?.middleName ?? '',
      '0_employmentStartingDate': suggestion?.employmentStartingDate ?? '01/01/1950',
      '0_annualIncome': suggestion?.annualIncome ?? '$32,000',
      '0_isSelfEmployed': suggestion?.isSelfEmployed ?? false,
      lastName: suggestion?.surName,
      email: suggestion?.email,
      phoneNumber: suggestion?.mobileNumber,
      dateOfBirth: suggestion?.DOB ?? '01/01/1990',
      ssn: suggestion?.SSN ?? '123123123',
      [AddressFields.ADDRESS_LINE_1]: suggestion?.physicalAddress,
      [AddressFields.CITY]: suggestion?.city,
      [AddressFields.STATE]: suggestion?.state,
      [AddressFields.STATE_SHORT]: suggestion?.state_short,
      [AddressFields.ZIP]: suggestion?.zip,
    })
    setFormData((formData) => ({
      ...formData,
      firstName: suggestion?.firstName,
      middleName: suggestion?.middleName ?? '',
      employment: [
        {
          employmentStartingDate: suggestion?.employmentStartingDate ?? '01/01/1950',
          annualIncome: suggestion?.annualIncome ?? '$32,000',
          isSelfEmployed: false,
        },
      ],
      lastName: suggestion?.surName,
      email: suggestion?.email,
      phoneNumber: suggestion?.mobileNumber,
      dateOfBirth: suggestion?.DOB ?? '01/01/1990',
      ssn: suggestion?.SSN ?? '123123123',
      [AddressFields.ADDRESS_LINE_1]: suggestion?.physicalAddress,
      [AddressFields.CITY]: suggestion?.city,
      [AddressFields.STATE]: suggestion?.state,
      [AddressFields.STATE_SHORT]: suggestion?.state_short,
      [AddressFields.ZIP]: suggestion?.zip,
    }))
    setShowSuggestions(false)
  }

  const { firstName = '' } = formikBag?.values
  const exampleData =
    process.env.REACT_APP_BYPASS_INSTNT === 'true' ? experianUsers : exampleApplicants
  const suggestions = exampleData
    .filter((applicant) => applicant.firstName?.toLowerCase().includes(firstName?.toLowerCase()))
    ?.slice(0, 5)
  return (
    <AutoCompleteApplicantResults
      suggestions={suggestions}
      placeholder={placeholder}
      value={firstName}
      onFocus={() => !!firstName && setShowSuggestions(true)}
      onChange={handleChange}
      onSelect={handleSelect}
      onMouseDown={(e) => {
        e.preventDefault()
        mousedownOnSuggestionRef.current = true
      }}
      onMouseUp={(e) => (mousedownOnSuggestionRef.current = false)}
      onTouchStart={(e) => (mousedownOnSuggestionRef.current = true)}
      onTouchEnd={(e) => (mousedownOnSuggestionRef.current = false)}
      onMouseLeave={(e) => (mousedownOnSuggestionRef.current = false)}
      onBlur={() => {
        if (!mousedownOnSuggestionRef.current) {
          formikBag.setFieldTouched('firstName', true)
          setShowSuggestions(false)
        }
      }}
      hasError={hasError}
      showSuggestions={showSuggestions}
    />
  )
}

export default AutoCompleteApplicant
