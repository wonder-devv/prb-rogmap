import { Formik, FormikProps } from 'formik'
import * as Y from 'yup'
import ApplicationSectionWrapper from '../../atoms/ApplicationSectionWrapper'
import React, { useContext, useEffect, useRef, useState } from 'react'

import { ApplicationContext, sections } from '../../../contexts/ApplicationContext'
import { IFormValues } from '../../../types'
import ApplicationSection from '../../templates/ApplicationSection'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import FormField from '../../molecules/FormField'
import ReactGA from 'react-ga'

const Security: React.FC = () => {
  const [topSectionDone] = useState(false)
  const { formData, setFormData, setCurrentSectionId } = useContext(ApplicationContext)
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    ReactGA.event({
      category: 'Application General',
      label: 'Security',
      action: '',
    })
  }, [])

  const submitForm = () => {
    setFormData((formData) => ({
      ...formData,
      ssn: bagRef.current?.values.ssn?.trim() ?? '',
    }))
    setCurrentSectionId(sections.TERMS)
  }

  const allRequiredFieldsPopulated = () => bagRef.current?.values.ssn

  const isButtonDisabled = () =>
    !allRequiredFieldsPopulated() ||
    !bagRef?.current?.isValid ||
    // bagRef?.current.isSubmitting ||
    bagRef?.current.isValidating

  return (
    <Formik
      initialValues={
        {
          ssn: formData.ssn,
        } as IFormValues
      }
      validationSchema={Y.object().shape({
        ssn: Y.string()
          .max(9, 'Please enter a valid SSN')
          .min(9, 'Please enter a valid SSN')
          .matches(/^\d+$/, 'Please enter a valid SSN')
          .required('SSN is required'),
      })}
      onSubmit={submitForm}
    >
      {(formikBag) => {
        bagRef.current = formikBag
        return (
          <ApplicationSection
            onSubmitText="Next"
            onSubmit={() => bagRef.current?.submitForm()}
            isButtonDisabled={isButtonDisabled()}
          >
            <ApplicationSectionHeader title="Security" animateCheck={topSectionDone} />
            <ApplicationSectionWrapper>
              <FormField formikBag={formikBag} name="ssn" label="SSN" type="password" isNumeric />
            </ApplicationSectionWrapper>
          </ApplicationSection>
        )
      }}
    </Formik>
  )
}

export default Security
