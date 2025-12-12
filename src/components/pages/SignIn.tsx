import { Formik, FormikProps } from 'formik'
import { Helmet } from 'react-helmet'
import { useHistory } from 'react-router-dom'
import * as Y from 'yup'
import React, { useEffect, useContext, useRef, useState } from 'react'

import { AuthContext } from '../../contexts/AuthContext'
import { Flex, Text } from '../elements'
import { IFormValues } from '../../types'
import { paths } from '../../utils/Routes'
import { scrollToTop } from '../../utils/helpers'
import { useTheme } from '../../hooks/useTheme'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'

import Button from '../atoms/Button'
import FormField from '../molecules/FormField'
import VitalSpinner from '../atoms/VitalSpinner'
import Link from '../atoms/Link'
import SignInCardsImage from '../molecules/SignInCardsImage'
import WaitlistedMemberFAQModal from '../molecules/WaitlistedMemberFAQModal'
import BetaUserLoginModal from '../molecules/BetaUserLoginModal'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import * as errors from '../../constants/errorMessages'
import ContentContainer from '../atoms/ContentContainer'

// TODO: REMOVE AFTER BETA

const SignIn: React.FC = () => {
  const { loginUser, authContextLoading } = useContext(AuthContext)
  const { setIsNewUser, setIsPasswordReset } = useContext(CurrentUserContext)
  const { colors, fonts, fontSizes } = useTheme()
  const [openFaqModal, setOpenFaqModal] = useState(false)
  const [openBetaUserLoginModal, setOpenBetaUserLoginModal] = useState(false)
  const bagRef = useRef<FormikProps<IFormValues>>()
  const history = useHistory()
  const [showSpinner, setShowSpinner] = useVitalSpinner(false, { withScroll: false })

  useEffect(() => {
    scrollToTop()
  }, [])

  useEffect(() => {
    setShowSpinner(authContextLoading)
  }, [authContextLoading, setShowSpinner])

  const handleSubmit = async () => {
    bagRef.current?.setErrors({})

    try {
      const userResponse = await loginUser({
        email: bagRef.current?.values['email'] ?? '',
        password: bagRef.current?.values['password'] ?? '',
      })

      if (userResponse.IsNew || userResponse.IsPasswordReset) {
        !!userResponse.IsNew && setIsNewUser(true)
        !!userResponse.IsPasswordReset && setIsPasswordReset(true)
        history.push(paths.setPassword.path)
      } else {
        history.push(paths.dashboard.path)
      }
    } catch (err) {
      if ((err as Error)?.message === errors.BETA_USER) {
        setOpenBetaUserLoginModal(true)
      } else {
        bagRef.current?.setErrors({ email: (err as Error).message })
      }
    }
  }

  return (
    <ContentContainer px={0}>
      <Flex flexDirection="column" justifyContent="space-between" flex={1}>
        <Helmet>
          <title>Sign In - VITAL Card</title>
          <meta name="title" content="Sign In - VITAL Card" />
          <meta name="description" content="Sign In to your VITAL dashboard." />
        </Helmet>
        <VitalSpinner show={showSpinner} ease />
        <WaitlistedMemberFAQModal open={openFaqModal} handleClose={() => setOpenFaqModal(false)} />
        <BetaUserLoginModal
          open={openBetaUserLoginModal}
          handleClose={() => setOpenBetaUserLoginModal(false)}
        />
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
            initialValues={{ email: '', password: '' } as IFormValues}
            validationSchema={Y.object().shape({
              email: Y.string().email('Please enter a valid email').required('Email is required'),
              password: Y.string().required('Password is required'),
            })}
            onSubmit={handleSubmit}
          >
            {(formikBag) => {
              bagRef.current = formikBag
              return (
                <Flex flexDirection="column" mt={[0, 0, 0, 18, 0]} mb={[8, 8, 8, 0]} px={[2, 0]}>
                  <Text
                    fontFamily={fonts.tertiary}
                    fontSize={fontSizes[6]}
                    color={colors.black}
                    mb={4}
                  >
                    Check your stats
                  </Text>

                  <Text
                    fontFamily={fonts.secondary}
                    fontSize={fontSizes[1]}
                    color={colors.header}
                    mb={5}
                    maxWidth={375}
                  >
                    Enter your email and password to check your current stats and see your referral
                    link.
                  </Text>
                  <Flex flexDirection="column">
                    <FormField
                      formikBag={formikBag}
                      name="email"
                      type="email"
                      label="Email"
                      id="email-field"
                    />
                    <FormField
                      formikBag={formikBag}
                      name="password"
                      type="password"
                      label="Password / Login code"
                      id="password-field"
                    />
                    <Button
                      width={148}
                      mb={5}
                      fontSizeOverride="16px"
                      height={36}
                      onClick={formikBag.submitForm}
                      data-testid="submit-btn"
                      id="sign-in-button"
                    >
                      Sign In
                    </Button>

                    <Link path={paths.getNewPassword}>
                      <Text
                        textAlign="start"
                        color={colors.header}
                        mb={3}
                        fontFamily={fonts.secondary_book}
                        fontSize={12}
                      >
                        Forgot password?
                      </Text>
                    </Link>

                    <Link onClick={() => setOpenFaqModal(true)}>
                      <Text
                        textAlign="start"
                        color={colors.header}
                        fontFamily={fonts.secondary_book}
                        fontSize={12}
                      >
                        Don't have an account or password?
                      </Text>
                    </Link>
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

export default SignIn
