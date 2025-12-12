import { styled } from '../../styles/settings/theme'
import React, { MouseEvent, TouchEvent } from 'react'

import { useTheme } from '../../hooks/useTheme'

import { Box } from '../elements'
import Input from '../atoms/Input'
import SelectFieldResultItem from '../atoms/SelectFieldResultItem'
import SelectFieldResultsContainer from '../atoms/SelectFieldResultsContainer'

const Container = styled(Box)`
  border-radius: 15px 15px 0 0;
`

interface IAutoCompleteApplicantResultsProps {
  suggestions: Record<string, string>[]
  placeholder: string
  value: any
  onFocus?: () => void
  onChange: (value: string) => void
  onSelect: (suggestion: Record<string, string>) => void
  onBlur?: () => void
  onMouseDown?: (e: MouseEvent) => void
  onMouseUp?: (e: MouseEvent) => void
  onTouchStart?: (e: TouchEvent) => void
  onTouchEnd?: (e: TouchEvent) => void
  onMouseLeave?: (e: MouseEvent) => void
  hasError?: boolean
  showSuggestions: boolean
}

const AutoCompleteApplicantResults: React.FC<IAutoCompleteApplicantResultsProps> = ({
  suggestions,
  placeholder,
  value,
  onFocus,
  onChange,
  onSelect,
  onBlur,
  onMouseDown,
  onMouseUp,
  onTouchStart,
  onTouchEnd,
  onMouseLeave,
  hasError,
  showSuggestions,
}) => {
  const { colors } = useTheme()
  return (
    <Container backgroundColor={suggestions.length ? colors.offWhite : 'transparent'}>
      <Input
        placeholder={placeholder}
        role="combobox"
        type="text"
        autoComplete="new-password"
        value={value}
        hasError={hasError}
        onChange={(e) => onChange(e?.target?.value)}
        onFocus={(_e) => onFocus?.()}
        onBlur={(_e) => onBlur?.()}
      />
      {!!showSuggestions && !!suggestions.length && (
        <SelectFieldResultsContainer>
          {suggestions.map((suggestion, index) => {
            return (
              <SelectFieldResultItem
                role="option"
                key={index}
                onClick={(e) => onSelect(suggestion)}
                hasBorder={index < suggestions.length - 1}
                resultText={`${suggestion.firstName}${
                  !!suggestion.decision
                    ? `- (${suggestion.decision})`
                    : `${suggestion.middleName ? ` ${suggestion.middleName}` : ''} ${
                        suggestion.surName
                      } (Experian)`
                }`}
                onMouseDown={onMouseDown}
                onMouseUp={onMouseUp}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                onMouseLeave={onMouseLeave}
              />
            )
          })}
        </SelectFieldResultsContainer>
      )}
    </Container>
  )
}

export default AutoCompleteApplicantResults
