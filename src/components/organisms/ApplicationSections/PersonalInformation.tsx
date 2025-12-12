import React, { Fragment, useContext, useEffect, useRef, useState } from 'react'
import { useHistory } from 'react-router-dom'
import { Formik, FormikProps } from 'formik'

import { ApplicationContext, sections } from '../../../contexts/ApplicationContext'
import { IFormValues } from '../../../types'
import { bottomSectionSchema, topSectionSchema } from '../../../validators/personalInformation'
import AddressFields from '../../../constants/addressFields'
import { checkIfEmailOrPhoneExists } from '../../../utils/api'
import { scrollToTop } from '../../../utils/helpers'
import { formatPhone } from '../../../utils/formatting'

import ApplicationSection from '../../templates/ApplicationSection'
import ApplicationSectionWrapper from '../../atoms/ApplicationSectionWrapper'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import FormField from '../../molecules/FormField'

import AnimatedSection from '../AnimatedSection'
import AnimatedSubSection from '../AnimatedSubSection'
import PersonalInformationModal from '../../molecules/PersonalInformationModal'
import VerifyOtpModal from '../../molecules/VerifyOtpModal'
import { AuthContext } from '../../../contexts/AuthContext'
import ReactGA from 'react-ga'

const {
  REACT_APP_BYPASS_PHONE_VALIDATION,
  REACT_APP_BYPASS_EMAIL_VALIDATION,
  REACT_APP_BYPASS_INSTNT,
  REACT_APP_USE_OTP,
} = process.env
const BYPASS_PHONE_VALIDATION = REACT_APP_BYPASS_PHONE_VALIDATION === 'true'
const BYPASS_EMAIL_VALIDATION = REACT_APP_BYPASS_EMAIL_VALIDATION === 'true'
const BYPASS_INSTNT = REACT_APP_BYPASS_INSTNT === 'true'
const USE_OTP = REACT_APP_USE_OTP === 'true'

const sectionFields: Record<string, Record<string, boolean>> = {
  firstName: { top: true, required: true },
  lastName: { top: true, required: true },
  middleName: { top: true, required: false },
  dateOfBirth: { top: true, required: true },
  email: { required: true },
  phoneNumber: { required: true },
  [AddressFields.ADDRESS_LINE_1]: { required: true },
  [AddressFields.ADDRESS_LINE_2]: { required: false },
  [AddressFields.CITY]: { required: true },
  [AddressFields.STATE]: { required: true },
  [AddressFields.STATE_SHORT]: { required: true },
  [AddressFields.ZIP]: { required: true },
}

const PersonalInformation: React.FC = () => {
  const history = useHistory()

  const {
    instnt,
    formData,
    showPersonalInfoModal,
    setFormData,
    setApplicationLoading,
    setCurrentSectionId,
    setOnBackButtonClick,
    setShowBackButton,
    setShowPersonalInfoModal,
    otpStatus,
    showOtpModal,
    setShowOtpModal,
    sendOtp,
    verifyOtp,
    updateOtpStatus,
  } = useContext(ApplicationContext)
  const { appAccessToken } = useContext(AuthContext)
  const [topSectionDone, setTopSectionDone] = useState(!!formData.zip)
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    ReactGA.event({
      category: 'Application General',
      label: 'Personal Information',
      action: '',
    })

    scrollToTop()
  }, [])

  useEffect(() => {
    setShowBackButton(true)
  }, [setShowBackButton])

  useEffect(() => {
    // only show modal on render if it has not been shown before (which we know if the value is null)
    if (!!instnt && appAccessToken && showPersonalInfoModal === null) setShowPersonalInfoModal(true)
  }, [instnt, showPersonalInfoModal, setShowPersonalInfoModal, appAccessToken])

  useEffect(() => {
    if (topSectionDone) {
      bagRef?.current?.setSubmitting(false)
      bagRef?.current?.setTouched({
        firstName: true,
        middleName: true,
        lastName: true,
        dateOfBirth: true,
      })
      ReactGA.event({
        category: 'Application General',
        label: 'Contact Information',
        action: '',
      })
      setOnBackButtonClick(() => () => setTopSectionDone(false))
    } else {
      //Arbitrarily chose a field to touch so the form is registered as valid when moving back to the first section
      !!bagRef.current?.values?.firstName && bagRef.current?.setTouched?.({ firstName: true })
      setOnBackButtonClick(() => () => {
        history.goBack()
        setShowBackButton(false)
      })
    }
  }, [history, topSectionDone, setShowBackButton, setOnBackButtonClick])

  const submitTopForm = () => {
    setFormData((formData) => ({
      ...formData,
      firstName: bagRef.current?.values.firstName?.trim() ?? '',
      middleName: bagRef.current?.values.middleName?.trim() ?? '',
      lastName: bagRef.current?.values.lastName?.trim() ?? '',
      dateOfBirth: bagRef.current?.values.dateOfBirth?.trim() ?? '',
    }))
    scrollToTop()
    setTopSectionDone(true)
  }

  const allRequiredFieldsPopulated = () =>
    Object.keys(sectionFields)
      .filter(
        (fieldName) =>
          !!sectionFields[fieldName].required && sectionFields[fieldName].top === !topSectionDone,
      )
      .filter((requiredField) => !bagRef?.current?.values?.[requiredField])?.length === 0

  const submitBottomForm = async () => {
    if (!!bagRef?.current?.values.phoneNumber && !!bagRef.current.values.email) {
      try {
        // Added loading state since we are hitting an API>
        setApplicationLoading(true)

        // Checkes email & phone individually on form submit.
        const emailExistsResponse = await checkIfEmailOrPhoneExists({
          Email: bagRef.current.values.email,
        })
        const phoneExistsResponse = await checkIfEmailOrPhoneExists({
          Phone: formatPhone(bagRef.current.values.phoneNumber),
        })
        setApplicationLoading(false)

        const emailExists = BYPASS_EMAIL_VALIDATION ? false : emailExistsResponse?.exists
        const phoneExists = BYPASS_PHONE_VALIDATION ? false : phoneExistsResponse?.exists

        // See validation schema for where this is used. Essentially Yup object looks for this value.
        // If it is set to true, it will add the validation error to email/phone field every time the
        // form is validated (on submit and on blur). This allows the error to persist.
        bagRef?.current?.setFieldValue('emailValidationError', emailExists)
        bagRef?.current?.setFieldValue('phoneValidationError', phoneExists)

        if (emailExists) {
          // Scroll to email field if email error
          const errorElement = document.querySelector(`[name=email]`) as HTMLElement
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        } else if (phoneExists) {
          // Scroll to phone field if phone error
          const errorElement = document.querySelector(`[name=phoneNumber]`) as HTMLElement
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        } else {
          if (!BYPASS_INSTNT && USE_OTP && otpStatus.status !== 'verified') {
            //Add form validate here for email/phone and then if they pass, send code & show the modal
            sendOtp(bagRef.current.values.phoneNumber)
          } else {
            goToNextSection()
          }
        }
      } catch (_) {
        setApplicationLoading(false)
      }
    }
  }

  const goToNextSection = () => {
    setOnBackButtonClick(null)
    setFormData((formData) => ({
      ...formData,
      email: bagRef.current?.values.email?.trim() ?? '',
      phoneNumber: bagRef.current?.values.phoneNumber?.trim() ?? '',
      [AddressFields.ADDRESS_LINE_1]:
        bagRef.current?.values[AddressFields.ADDRESS_LINE_1]?.trim() ?? '',
      [AddressFields.ADDRESS_LINE_2]:
        bagRef.current?.values[AddressFields.ADDRESS_LINE_2]?.trim() ?? '',
      [AddressFields.CITY]: bagRef.current?.values[AddressFields.CITY]?.trim() ?? '',
      [AddressFields.STATE]: bagRef.current?.values[AddressFields.STATE]?.trim() ?? '',
      [AddressFields.STATE_SHORT]: bagRef.current?.values[AddressFields.STATE_SHORT]?.trim() ?? '',
      [AddressFields.ZIP]: bagRef.current?.values[AddressFields.ZIP]?.trim() ?? '',
    }))
    setCurrentSectionId(sections.INCOME)
  }

  const isButtonDisabled = () =>
    !allRequiredFieldsPopulated() ||
    !bagRef?.current?.isValid ||
    bagRef?.current.isSubmitting ||
    bagRef?.current?.isValidating
  return (
    <Formik
      initialValues={
        {
          firstName: formData.firstName?.trim(),
          middleName: formData.middleName?.trim() ?? '',
          lastName: formData.lastName?.trim(),
          dateOfBirth: formData.dateOfBirth?.trim(),

          email: formData.email?.trim(),
          phoneNumber: formData.phoneNumber?.trim(),
          [AddressFields.ADDRESS_LINE_1]: formData.street1?.trim(),
          [AddressFields.ADDRESS_LINE_2]: formData.street2?.trim() ?? '',
          [AddressFields.CITY]: formData.city?.trim(),
          [AddressFields.STATE]: formData.state?.trim(),
          [AddressFields.STATE_SHORT]: formData.state_short?.trim(),
          [AddressFields.ZIP]: formData.zip?.trim(),

          // These are used in the Yup object. Every time a validation is run, Yup checks this value.
          // as long as these values don't change, the unique validation errors will always show on the email & phone fields.
          emailValidationError: false,
          phoneValidationError: false,
        } as IFormValues
      }
      validationSchema={topSectionDone ? bottomSectionSchema : topSectionSchema}
      onSubmit={topSectionDone ? submitBottomForm : submitTopForm}
    >
      {(formikBag) => {
        bagRef.current = formikBag
        return (
          <ApplicationSection
            onSubmitText="Next"
            onSubmit={() => bagRef.current?.submitForm()}
            isButtonDisabled={isButtonDisabled()}
          >
            <ApplicationSectionHeader title="Personal information" animateCheck={topSectionDone} />
            <AnimatedSection open={!topSectionDone}>
              <ApplicationSectionWrapper>
                <FormField
                  formikBag={formikBag}
                  name="firstName"
                  label="First name"
                  type={
                    process.env.REACT_APP_USE_FORM_SUGGESTIONS === 'true'
                      ? 'applicant_autocomplete'
                      : 'text'
                  }
                />
                <FormField formikBag={formikBag} name="middleName" label="Middle name" />
                <FormField formikBag={formikBag} name="lastName" label="Last name" />
                <FormField
                  formikBag={formikBag}
                  name="dateOfBirth"
                  label="Date of birth mm/dd/yyyy"
                  mask="99/99/9999"
                  isNumeric
                />
              </ApplicationSectionWrapper>
            </AnimatedSection>
            <AnimatedSubSection open={topSectionDone} text="Contact information">
              <ApplicationSectionWrapper>
                <FormField
                  formikBag={formikBag}
                  name="email"
                  label="Email"
                  type="email"
                  // remove validation error when user changes value.
                  onChange={() => formikBag.setFieldValue('emailValidationError', false)}
                />
                <FormField
                  formikBag={formikBag}
                  name="phoneNumber"
                  label="Phone number"
                  type="phone"
                  mask="(999) 999-9999"
                  isNumeric
                  // remove validation error when user changes value.
                  onChange={() => formikBag.setFieldValue('phoneValidationError', false)}
                />
                <FormField
                  formikBag={formikBag}
                  name={AddressFields.ADDRESS_LINE_1}
                  label="Address line 1"
                  type="address_autocomplete"
                />
                {!!formikBag.values.zip && (
                  <Fragment>
                    <FormField
                      formikBag={formikBag}
                      name={AddressFields.ADDRESS_LINE_2}
                      label="Address line 2"
                      type="text"
                    />
                    <FormField
                      formikBag={formikBag}
                      name={AddressFields.CITY}
                      label="City"
                      type="text"
                    />
                    <FormField
                      formikBag={formikBag}
                      name={AddressFields.STATE}
                      label="State"
                      type="text"
                    />
                    <FormField
                      formikBag={formikBag}
                      name={AddressFields.ZIP}
                      label="Zip code"
                      isNumeric
                    />
                  </Fragment>
                )}
              </ApplicationSectionWrapper>
            </AnimatedSubSection>
            <PersonalInformationModal
              open={!!showPersonalInfoModal}
              onClose={() => {
                ReactGA.event({
                  category: 'Application General',
                  label: 'Prelaunch Popup',
                  action: '',
                })
                setShowPersonalInfoModal(false)
              }}
            />
            <VerifyOtpModal
              open={showOtpModal}
              sendOtp={sendOtp}
              verifyOtp={verifyOtp}
              otpStatus={otpStatus}
              updateOtpStatus={updateOtpStatus}
              setShowOtpModal={setShowOtpModal}
              goToNextSection={goToNextSection}
            />
          </ApplicationSection>
        )
      }}
    </Formik>
  )
}

export default PersonalInformation
