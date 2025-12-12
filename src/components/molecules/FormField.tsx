import { Field, FormikProps } from 'formik'
import React from 'react'

import { styled, Theme } from '../../styles/settings/theme'
import { IFormValues } from '../../types'
import { Text } from '../../components/elements'

import AutoCompleteAddress from '../organisms/AutoCompleteAddress'
import AutoCompleteApplicant from '../organisms/AutoCompleteApplicant'
import FormFieldError from '../atoms/FormFieldError'
import FormFieldWrapper from '../atoms/FormFieldWrapper'
import Input from '../atoms/Input'
import { LabelProps } from '@rebass/forms'
import { useTheme } from '../../hooks/useTheme'
import { formatCurrency } from '../../utils/formatting'
import { AnimatePresence, motion } from 'framer-motion'

const Label = styled.label<LabelProps>`
  position: absolute;
  left: 27px;
  top: 7px;
  font-size: 16px;
  font-family: ${Theme.fonts.secondary};
  z-index: 1;
`

interface IFormFieldProps {
  formikBag: FormikProps<IFormValues>
  name: string
  label: string
  type?: string
  mask?: string
  disabled?: boolean
  subText?: string
  onChange?: () => void
  marginBottom?: number
  endAdornment?: string
  endAdornmentAction?: () => void
  isNumeric?: boolean
  id?: string
}

const FormField: React.FC<IFormFieldProps> = ({
  formikBag,
  name,
  label,
  type,
  mask,
  disabled,
  subText,
  onChange,
  marginBottom = 40,
  endAdornment,
  endAdornmentAction,
  isNumeric,
  id,
}) => {
  const { errors, touched, submitForm, values } = formikBag
  const { colors, fonts } = useTheme()
  const hasError = !!errors[name] && touched[name]

  const handleCurrencyChange = (e: React.ChangeEvent<any>) => {
    //Remove '$' from beginning and ensure only numbers and decimals
    const cleanValue = e.target.value?.replace('$', '').replace(/[^0-9.]/g, '')

    //Separate significant digits from fractional digits
    const splitValue = cleanValue?.split('.', 2)

    //Limit significant digits to 12 (999,999,999,999) basically for trillionaires
    const sigs = splitValue?.[0]?.substring(0, 12) ?? ''

    //Update formik value and trigger validation but only if something was typed (besides '.')
    //Handles a special case of '$.' being weird.
    cleanValue !== '.' && formikBag.setFieldValue(name, (!!cleanValue ? '$' : '') + sigs)
  }

  const handleCurrencyBlur = (e: React.FocusEvent<any>) => {
    //Remove '$' from beginning and any commas ','
    let value = e.target.value.replace(/[,$]/g, '')

    //Format number value as currency with 2 decimal places and a '$'
    value = formatCurrency(value)

    formikBag.setFieldValue(name, value)
  }

  return (
    <FormFieldWrapper
      mb={hasError && type !== 'otp' ? `${marginBottom + 16}px` : `${marginBottom}px`}
    >
      {!!values[name] && <Label htmlFor={name}>{label}</Label>}
      {type === 'address_autocomplete' ? (
        <AutoCompleteAddress
          key={name}
          formikBag={formikBag}
          placeholder={label}
          hasError={hasError}
        />
      ) : type === 'applicant_autocomplete' ? (
        <AutoCompleteApplicant
          key={name}
          formikBag={formikBag}
          placeholder={label}
          hasError={hasError}
        />
      ) : (
        <Field
          name={name}
          type={type || 'text'}
          as={Input}
          disabled={disabled}
          placeholder={label}
          mask={mask}
          hasError={hasError}
          isNumeric={isNumeric}
          id={id}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') {
              submitForm()
            }
            if (
              e.key === ' ' &&
              (formikBag?.values?.[name]?.length < 1 || /\s+$/.test(formikBag?.values?.[name]))
            ) {
              e.preventDefault()
              e.stopPropagation()
              return
            }
            return e
          }}
          onChange={(e: React.ChangeEvent<any>) => {
            onChange?.()
            e.target.value = e.target?.value?.replace?.(/^\s+/g, '').replace?.(/  +/g, ' ')
            if (type === 'currency') {
              handleCurrencyChange(e)
            } else {
              return formikBag.handleChange(e)
            }
          }}
          onBlur={(e: React.FocusEvent<any>) => {
            if (type === 'currency') {
              handleCurrencyBlur(e)
            }
            return formikBag.handleBlur(e)
          }}
          endAdornment={endAdornment}
          endAdornmentAction={endAdornmentAction}
          style={
            !!endAdornment
              ? {
                  borderTopRightRadius: 0,
                  borderBottomRightRadius: 0,
                  backgroundColor: '#FCFCFC',
                  borderColor: '#F0F0F0',
                }
              : {}
          }
        />
      )}

      {!!subText && (
        <Text fontFamily={fonts.secondary_book} ml={1} pt={1} color={colors.header} fontSize="12px">
          {subText}
        </Text>
      )}
      {
        <AnimatePresence>
          {hasError ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              exit={{ opacity: 0 }}
            >
              <FormFieldError name={name} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      }
    </FormFieldWrapper>
  )
}

export default FormField
