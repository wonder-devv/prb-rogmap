import { Formik, FormikProps } from 'formik'
import * as Y from 'yup'
import React, { useEffect, useContext, useState, useRef } from 'react'

import { Flex, Text } from '../elements'
import { AuthContext } from '../../contexts/AuthContext'
import { IFormValues } from '../../types'
import { resetPassword } from '../../utils/api'
import { scrollToTop } from '../../utils/helpers'
import { useTheme } from '../../hooks/useTheme'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'

import Button from '../atoms/Button'
import FormField from '../molecules/FormField'
import VitalSpinner from '../atoms/VitalSpinner'
import ResetPasswordSuccessModal from '../molecules/ResetPasswordSuccessModal'
import GeneralErrorModal from '../molecules/GeneralErrorModal'
import { useHistory } from 'react-router'
import { paths } from '../../utils/Routes'
import SignInCardsImage from '../molecules/SignInCardsImage'
import ContentContainer from '../atoms/ContentContainer'

// TODO: REMOVE AFTER BETA

const GetNewPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [showSpinner, setShowSpinner] = useVitalSpinner(true, { withScroll: false })

  const { appAccessToken, getApplicationToken } = useContext(AuthContext)
  const { colors, fonts, fontSizes } = useTheme()
  const history = useHistory()
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    setShowSpinner(isLoading)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading])

  useEffect(() => {
    scrollToTop()
  }, [])

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      await getApplicationToken()
    } catch (error) {
      setShowErrorModal(true)
      return
    }
    if (!!bagRef.current?.values.email) {
      try {
        const resetPasswordResponse = await resetPassword(bagRef.current?.values.email)
        if (resetPasswordResponse.status === 200 || resetPasswordResponse.status === 400) {
          setShowSuccessModal(true)
          setIsLoading(false)
        } else {
          setIsLoading(false)
          setShowErrorModal(true)
        }
      } catch (err) {
        setIsLoading(false)
        setShowErrorModal(true)
      }
    }
  }

  return (
    <ContentContainer px={0}>
      <Flex flexDirection="column" justifyContent="space-between" flex={1}>
        <ResetPasswordSuccessModal
          open={showSuccessModal}
          setOpen={setShowSuccessModal}
          onClose={() => history.push(paths.signIn.path)}
        />
        <GeneralErrorModal open={showErrorModal} setOpen={setShowErrorModal} />
        <VitalSpinner show={showSpinner} ease />

        <Flex
          px={[4, 4, 4, 8, 8, 8, 8, 16]}
          mb={[2, 2, 4, 12, 12, 0]}
          justifyContent="space-between"
          alignItems="center"
          flexDirection={[
            'column-reverse',
            'column-reverse',
            'column-reverse',
            'column-reverse',
            'column-reverse',
            'row',
          ]}
        >
          <Formik
            initialValues={{ email: '' } as IFormValues}
            validationSchema={Y.object().shape({
              email: Y.string().email('Invalid email.').required('Please enter email'),
            })}
            onSubmit={handleSubmit}
          >
            {(formikBag) => {
              bagRef.current = formikBag
              const isButtonDisabled =
                !formikBag?.isValid || formikBag.isSubmitting || !formikBag?.values?.email
              return (
                <Flex
                  flexDirection="column"
                  mt={[4, 4, 4, 22, 0]}
                  mb={[8, 8, 8, 0]}
                  px={[2, 0]}
                  maxWidth={['100%', '100%', '100%', '100%', '600px', '420px']}
                >
                  <Text
                    fontFamily={fonts.tertiary}
                    fontSize={fontSizes[6]}
                    color={colors.black}
                    mb={4}
                    pb={1}
                  >
                    Get a new password
                  </Text>
                  <Flex flexDirection="column">
                    <FormField formikBag={formikBag} name="email" type="email" label="Email" />
                    <Button
                      width={148}
                      mb={5}
                      fontSizeOverride="16px"
                      height={36}
                      onClick={isButtonDisabled ? () => {} : formikBag.submitForm}
                      disabled={isButtonDisabled}
                    >
                      Send
                    </Button>
                  </Flex>
                </Flex>
              )
            }}
          </Formik>
          <SignInCardsImage />
        </Flex>
      </Flex>
    </ContentContainer>
  )
}

export default GetNewPassword
