import { FormikProps } from 'formik'
import PlacesAutocomplete, { geocodeByPlaceId } from 'react-places-autocomplete'
import React from 'react'

import { IFormValues } from '../../types'
import AddressFields from '../../constants/addressFields'

import AutoCompleteAddressResults from '../molecules/AutoCompleteAddressResults'

interface IAutoCompleteAddressProps {
  formikBag: FormikProps<IFormValues>
  placeholder: string
  hasError?: boolean
}

const AutoCompleteAddress: React.FC<IAutoCompleteAddressProps> = ({
  formikBag,
  placeholder,
  hasError,
}) => {
  return (
    <PlacesAutocomplete
      value={formikBag.values[AddressFields.ADDRESS_LINE_1]}
      onChange={(value) => formikBag.setFieldValue(AddressFields.ADDRESS_LINE_1, value)}
      onSelect={(_value, placeId) => {
        geocodeByPlaceId(placeId)
          .then((results) => {
            const components = results[0].address_components
            const streetNumber = components.find((c) => c.types.includes('street_number'))
            const route = components.find((c) => c.types.includes('route'))

            const street1 =
              streetNumber && route
                ? `${streetNumber.long_name} ${route.long_name}`
                : streetNumber
                ? streetNumber.long_name
                : route
                ? route.long_name
                : ''

            formikBag.setValues({
              ...formikBag.values,
              [AddressFields.ADDRESS_LINE_1]: street1,
              [AddressFields.CITY]:
                components.find((c) => c.types.includes('locality'))?.long_name ??
                components.find((c) => c.types.includes('sublocality'))?.long_name ??
                '',
              [AddressFields.STATE]:
                components.find((c) => c.types.includes('administrative_area_level_1'))
                  ?.long_name ?? '',
              [AddressFields.STATE_SHORT]:
                components.find((c) => c.types.includes('administrative_area_level_1'))
                  ?.short_name ?? '',
              [AddressFields.ZIP]:
                components.find((c) => c.types.includes('postal_code'))?.long_name ?? '',
            })
          })
          .catch((error) => {
            console.log(error)
          })
      }}
      searchOptions={{
        types: ['address'],
        componentRestrictions: {
          country: 'us',
        },
      }}
    >
      {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
        <AutoCompleteAddressResults
          hasError={hasError}
          placeholder={placeholder}
          getInputProps={getInputProps}
          suggestions={suggestions}
          getSuggestionItemProps={getSuggestionItemProps}
          loading={loading}
          onBlur={() => formikBag.setFieldTouched(AddressFields.ADDRESS_LINE_1, true)}
        />
      )}
    </PlacesAutocomplete>
  )
}

export default AutoCompleteAddress
