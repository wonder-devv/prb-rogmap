import { Formik, FormikProps } from 'formik'
import { useHistory } from 'react-router-dom'
import * as Y from 'yup'
import React, { useEffect, useContext, useState, useRef } from 'react'

import { AuthContext, userOtpFromStorage } from '../../contexts/AuthContext'
import { Box, Flex, Text } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { IFormValues } from '../../types'
import { setPassword } from '../../utils/api'
import { paths } from '../../utils/Routes'
import { scrollToTop } from '../../utils/helpers'
import { useTheme } from '../../hooks/useTheme'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'

import ContentContainer from '../atoms/ContentContainer'
import Button from '../atoms/Button'
import FormField from '../molecules/FormField'
import VitalSpinner from '../atoms/VitalSpinner'
import SignInCardsImage from '../molecules/SignInCardsImage'

// TODO: REMOVE AFTER BETA

const SetPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showSpinner, setShowSpinner] = useVitalSpinner(true, { withScroll: false })
  const { vitalStats, isNewUser, isPasswordReset, setIsNewUser, setIsPasswordReset } =
    useContext(CurrentUserContext)
  const { logout } = useContext(AuthContext)
  const { colors, fonts, fontSizes } = useTheme()
  const history = useHistory()
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    scrollToTop()
  }, [])

  useEffect(() => {
    setShowSpinner(isLoading)
  }, [isLoading, setShowSpinner])

  useEffect(() => {
    if (!isNewUser && !isPasswordReset && history) {
      history.push(paths.dashboard.path)
    }
  }, [history, isNewUser, isPasswordReset])

  useEffect(() => {
    if ((isNewUser || isPasswordReset) && !userOtpFromStorage()) {
      logout()
    }
  }, [isNewUser, isPasswordReset, logout])

  const handleSubmit = async () => {
    setIsLoading(true)
    if (bagRef.current?.values.password !== bagRef.current?.values.passwordConfirmation) {
      bagRef?.current?.setFieldError(
        'passwordConfirmation',
        'Password and password confirmation do not match.',
      )
      setIsLoading(false)
    } else if (!!bagRef.current?.values.password) {
      try {
        const setPasswordResponse = await setPassword(
          userOtpFromStorage(),
          bagRef.current?.values.password,
        )
        if (setPasswordResponse.status === 401) {
          logout()
        } else if (setPasswordResponse.status === 500) {
          bagRef?.current?.setFieldError('password', 'Invalid password.')
        } else if (setPasswordResponse.status === 200) {
          isNewUser && setIsNewUser(false)
          isPasswordReset && setIsPasswordReset(false)
          history.push(paths.dashboard.path)
        } else {
          setIsLoading(false)
          bagRef.current.setFieldError('password', 'An unexpected error occured. Please try again.')
        }
      } catch (err) {
        setIsLoading(false)
        bagRef.current.setFieldError('password', 'An unexpected error occured. Please try again.')
      }
    }
  }

  return (
    <ContentContainer px={0}>
      <Flex flexDirection="column" justifyContent="space-between" flex={1}>
        <VitalSpinner show={showSpinner} ease />
        {isLoading && !vitalStats && <Box height="100vh" backgroundColor="white" />}

        <Flex
          px={[2, 2, 4, 8, 8, 8, 8, 16]}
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
            initialValues={{ password: '', passwordConfirmation: '' } as IFormValues}
            validationSchema={Y.object().shape({
              password: Y.string()
                .required('Password is required.')
                .matches(
                  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                  'Invalid password.',
                ),
              passwordConfirmation: Y.string().required('Password confirmation is required.'),
            })}
            onSubmit={handleSubmit}
          >
            {(formikBag) => {
              bagRef.current = formikBag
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
                  >
                    Set password
                  </Text>
                  <Text
                    fontFamily={fonts.secondary}
                    fontSize={fontSizes[1]}
                    color={colors.header}
                    mb={4}
                    pb={1}
                    maxWidth={375}
                  >
                    Set your secured password
                  </Text>
                  <Flex flexDirection="column">
                    <FormField
                      formikBag={formikBag}
                      name="password"
                      type="password"
                      label="Password"
                      subText="8 characters -1 uppercase, 1 lower case, 1 special character, 1 number"
                    />
                    <FormField
                      formikBag={formikBag}
                      name="passwordConfirmation"
                      type="password"
                      label="Confirm password"
                    />
                    <Button
                      width={148}
                      mb={5}
                      fontSizeOverride="16px"
                      height={36}
                      onClick={formikBag.submitForm}
                    >
                      Confirm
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

export default SetPassword
