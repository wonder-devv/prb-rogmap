import React, { useContext, useEffect, useRef, useState } from 'react'
import * as Y from 'yup'
import { Formik, FormikProps } from 'formik'
import { ObjectShape } from 'yup/lib/object'
import ApplicationSectionWrapper from '../../atoms/ApplicationSectionWrapper'

import { ApplicationContext, Employment, sections } from '../../../contexts/ApplicationContext'
import { IFormValues } from '../../../types'
import { useTheme } from '../../../hooks/useTheme'

import icons from '../../icons'
import { Box, Flex, Text } from '../../elements'
import ApplicationSection from '../../templates/ApplicationSection'
import Icon from '../../atoms/Icon'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import FormField from '../../molecules/FormField'
import GreenCheckBox from '../../molecules/GreenCheckBox'
import { dateValidation } from '../../../utils/helpers'
import { AnimatePresence, motion } from 'framer-motion'
import ReactGA from 'react-ga'

type FieldType = 'date' | 'income' | 'self_employed'

type IncomeField = {
  fieldType: FieldType
  fieldName: string
  initialValue: string | boolean
  index: number
  removed: boolean
}

type EmploymentFields = 'employmentStartingDate' | 'annualIncome' | 'isSelfEmployed'

const fieldNames: Record<FieldType, EmploymentFields> = {
  income: 'annualIncome',
  date: 'employmentStartingDate',
  self_employed: 'isSelfEmployed',
}

const Income: React.FC = () => {
  const { fonts, fontSizes } = useTheme()
  const { formData, setFormData, setCurrentSectionId, setOnBackButtonClick } =
    useContext(ApplicationContext)
  const [removedIndices, setRemovedIndices] = useState<number[]>([])
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    ReactGA.event({
      category: 'Application General',
      label: 'Income',
      action: '',
    })
  }, [])

  useEffect(() => {
    setOnBackButtonClick(() => () => {
      saveForm()
      setCurrentSectionId(sections.PERSONAL_INFORMATION)
    })
  }, [setOnBackButtonClick])

  // Create fields based on what exists already in ApplicationContext for "employment" field for formData
  // Creating an array of IncomeField objects (defined above) which gives Formik everything it needs to set default value & set validation.
  const fields = formData.employment.reduce((acc: IncomeField[], curr) => {
    let index = formData.employment.indexOf(curr)
    const startDateFieldName = `${index}_employmentStartingDate`
    const incomeFieldName = `${index}_annualIncome`
    const selfEmployedFieldName = `${index}_isSelfEmployed`
    acc.push({
      fieldType: 'date',
      fieldName: startDateFieldName,
      initialValue: curr.employmentStartingDate,

      // Index in the employment array. Since both income & date field will belong to same index
      index,
      // We keep all the fields in the array even when removed, we just don't render and don't validate the removed fields.
      // This allows clean handling of the edge case of a user adding 3 jobs and then deleting the second one
      // (or in general just not deleting the last job in the list)
      removed: removedIndices.includes(index),
    })
    acc.push({
      fieldType: 'income',
      fieldName: incomeFieldName,
      initialValue: curr.annualIncome,
      index,
      removed: removedIndices.includes(index),
    })
    acc.push({
      fieldType: 'self_employed',
      fieldName: selfEmployedFieldName,
      initialValue: !!curr.isSelfEmployed,
      index,
      removed: removedIndices.includes(index),
    })
    return acc
  }, [])

  const addField = () => {
    // Add another Employment instead to the employment array in formData
    setFormData((formData) => ({
      ...formData,
      employment: [
        ...formData.employment,
        {
          employmentStartingDate: '',
          annualIncome: '',
          isSelfEmployed: false,
        },
      ],
    }))
  }

  const removeField = (index: number) => {
    // Add index to "removed indices" variable in state.
    // This will result in the assocaited field instance in the fields array above having "removed" set to true
    // which allows Formik to not render it and not validate it.
    setRemovedIndices([...removedIndices, index])

    // Remove errors from Formik instances related to removed fields to avoid any issues moving submitting form
    const fieldNames = fields
      .filter((field) => field.index === index)
      .map((field) => field.fieldName)
    fieldNames.forEach((name) => bagRef?.current?.setFieldError(name, undefined))
  }

  const submitForm = () => {
    saveForm()
    setCurrentSectionId(sections.SECURITY)
    setOnBackButtonClick(null)
  }

  const saveForm = () => {
    setFormData((formData) => ({
      ...formData,

      // Takes the list of fields from fields array above and converts into an array of Employment objects to store in ApplicationContext
      employment: fields
        .filter((field) => !field.removed)
        .reduce((acc: Employment[], curr) => {
          const fieldName = fieldNames[curr.fieldType]
          const fieldValue = (bagRef?.current?.values[curr.fieldName] as string | boolean) ?? ''
          if (acc[curr.index]) {
            if (fieldName === 'isSelfEmployed')
              acc[curr.index].isSelfEmployed = fieldValue as boolean
            else acc[curr.index][fieldName] = (fieldValue as string)?.trim()
          } else {
            acc[curr.index] = { [fieldName]: fieldValue } as Employment
          }
          return acc
        }, [])
        .filter(Boolean),
      activeDutyMember: !!bagRef.current?.values?.activeDutyMember,
    }))
  }

  const allRequiredFieldsPopulated = () =>
    fields
      .filter((field) => !field.removed && field.fieldType !== 'self_employed')
      .filter((field) => !bagRef?.current?.values[field.fieldName])?.length === 0

  const isButtonDisabled = () =>
    !allRequiredFieldsPopulated() ||
    !bagRef?.current?.isValid ||
    // bagRef?.current.isSubmitting ||
    bagRef?.current.isValidating

  return (
    <Formik
      // Converts array of fields from fields const above and converts to an initial values object
      // based on the IncomeField instance's initialValue
      initialValues={Object.assign(
        fields.reduce((acc: Record<string, string | boolean>, curr) => {
          acc[curr.fieldName] = curr.initialValue
          return acc
        }, {}) as IFormValues,
        formData.activeDutyMember ? { activeDutyMember: formData.activeDutyMember } : {},
      )}
      // Converts array of fields from fields const above and converts to a validation schema
      // based on the IncomeField instance's fieldType. Fields marked as removed are filtered out so that they are not validated.
      validationSchema={Y.object().shape(
        fields
          .filter((field) => !field.removed)
          .reduce((acc: ObjectShape, curr) => {
            acc[curr.fieldName] =
              curr.fieldType === 'income'
                ? Y.string()
                    .trim()
                    .test('min income', 'Income must be greater than $0', (value?: string) => {
                      return !!value && parseInt(value.replace('$', '').split('.')[0]) > 0
                    })
                    .matches(/^[$][\d,]+(\.\d{1,2})?$/, 'Please enter a valid income')
                    .required('Income is required')
                : curr.fieldType === 'self_employed'
                ? Y.boolean()
                : Y.string()
                    .trim()
                    .min(10, 'Invalid date')
                    .max(10, 'Invalid date')
                    .test('Valid date', 'Invalid date', dateValidation)
            return acc
          }, {}),
      )}
      onSubmit={submitForm}
    >
      {(formikBag) => {
        bagRef.current = formikBag

        const nonDeletedFields = fields.filter((field) => !field.removed)
        const nonDeletedDates = nonDeletedFields.filter((field) => field.fieldType === 'date')
        return (
          <ApplicationSection
            onSubmitText="Next"
            onSubmit={() => bagRef.current?.submitForm()}
            isButtonDisabled={isButtonDisabled()}
          >
            <ApplicationSectionHeader title="Income" animateCheck={null} />
            <ApplicationSectionWrapper>
              <AnimatePresence>
                {nonDeletedFields.map((field, idx) => (
                  <motion.div
                    key={field.fieldName}
                    initial={idx <= 1 ? 'visible' : 'hidden'}
                    animate="visible"
                    exit="hidden"
                    variants={{
                      visible: { opacity: 1, height: 'auto' },
                      hidden: { opacity: 0, height: 0 },
                    }}
                    transition={{ duration: 0.6, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <>
                      {field.fieldType === 'self_employed' ? (
                        <GreenCheckBox
                          isChecked={formikBag?.values?.[field.fieldName]}
                          label="This position is self employed"
                          onClick={() =>
                            formikBag?.setFieldValue(
                              field.fieldName,
                              !formikBag?.values?.[field.fieldName],
                            )
                          }
                          pl={3}
                          mb={idx === nonDeletedFields.length - 1 ? 0 : 9}
                        />
                      ) : (
                        <FormField
                          formikBag={formikBag}
                          name={field.fieldName}
                          label={
                            field.fieldType === 'date'
                              ? field.index === 0
                                ? 'Starting date of current job'
                                : `Job ${nonDeletedDates.indexOf(field)} start date`
                              : 'Annual income'
                          }
                          type={field.fieldType === 'income' ? 'currency' : 'text'}
                          mask={field.fieldType === 'date' ? '99/99/9999' : undefined}
                          endAdornment={
                            field.index !== 0 && field.fieldType === 'date' ? 'ic_trash' : ''
                          }
                          marginBottom={field.fieldType === 'income' ? 24 : 40}
                          endAdornmentAction={() => removeField(field.index)}
                          isNumeric
                        />
                      )}
                    </>
                  </motion.div>
                ))}
              </AnimatePresence>
              <Flex
                // justifyContent="center"
                alignItems={['start', 'center']}
                mt={8}
                pb={2}
                pl={3}
                mb={[3, 4]}
                style={{ userSelect: 'none', cursor: 'pointer' }}
                onClick={addField}
                minWidth={['initial', 0]}
              >
                <Box mr="12px" mt={['4px', 0]}>
                  <Icon icon={icons['ic_green_plus']} ignoreWrapper />
                </Box>
                <Text fontSize={fontSizes[2]} fontFamily={fonts.secondary}>
                  Add a job (Applicable if you currently have more than 1 job)
                </Text>
              </Flex>
              <GreenCheckBox
                isChecked={formikBag?.values?.activeDutyMember ?? false}
                label="I am an active US military service member"
                onClick={() =>
                  formikBag?.setFieldValue('activeDutyMember', !formikBag?.values?.activeDutyMember)
                }
                // justifyContent="center"
                mb={10}
                pl={3}
              />
            </ApplicationSectionWrapper>
          </ApplicationSection>
        )
      }}
    </Formik>
  )
}

export default Income
