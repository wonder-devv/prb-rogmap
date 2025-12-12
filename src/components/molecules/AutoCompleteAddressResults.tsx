import { styled } from '../../styles/settings/theme'
import { Suggestion } from 'react-places-autocomplete'
import React from 'react'

import { useTheme } from '../../hooks/useTheme'

import { Box } from '../elements'
import Input from '../atoms/Input'
import SelectFieldResultItem from '../atoms/SelectFieldResultItem'
import SelectFieldResultsContainer from '../atoms/SelectFieldResultsContainer'

const Container = styled(Box)`
  border-radius: 15px 15px 0 0;
`

interface IAutoCompleteAddressResultsProps {
  hasError?: boolean
  placeholder: string
  loading: boolean
  onBlur: () => void
  suggestions: ReadonlyArray<Suggestion>
  getInputProps: <InputProps extends {}>(
    options?: InputProps,
  ) => {
    onBlur: React.FocusEventHandler
  } & InputProps
  getSuggestionItemProps: <SuggestionProps extends {}>(
    suggestion: Suggestion,
    options?: SuggestionProps,
  ) => {} & SuggestionProps
}

const AutoCompleteAddress: React.FC<IAutoCompleteAddressResultsProps> = ({
  placeholder,
  loading,
  hasError,
  onBlur,
  getInputProps,
  suggestions,
  getSuggestionItemProps,
}) => {
  const { colors } = useTheme()
  return (
    <Container backgroundColor={loading || suggestions.length ? colors.offWhite : 'transparent'}>
      <Input
        {...getInputProps({
          placeholder,
        })}
        hasError={hasError}
        onBlur={(event) => {
          getInputProps().onBlur(event)
          onBlur()
        }}
      />
      {(loading || !!suggestions.length) && (
        <SelectFieldResultsContainer>
          {loading && !suggestions.length && <SelectFieldResultItem resultText="loading..." />}
          {suggestions.map((suggestion, index) => {
            return (
              <SelectFieldResultItem
                {...getSuggestionItemProps(suggestion)}
                key={index}
                hasBorder={index < suggestions.length - 1}
                resultText={suggestion.description}
              />
            )
          })}
        </SelectFieldResultsContainer>
      )}
    </Container>
  )
}

export default AutoCompleteAddress
