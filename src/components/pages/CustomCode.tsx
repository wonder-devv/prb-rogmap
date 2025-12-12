import { Formik, FormikProps } from 'formik'
import { useHistory } from 'react-router-dom'
import * as Y from 'yup'
import React, { useEffect, useContext, useState, useRef } from 'react'

import { AuthContext } from '../../contexts/AuthContext'
import { Box, Flex, Text } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { IFormValues } from '../../types'
import { memberRetrieve, updateCustomCode } from '../../utils/api'
import { paths } from '../../utils/Routes'
import { scrollToTop } from '../../utils/helpers'
import { useTheme } from '../../hooks/useTheme'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'

import Button from '../atoms/Button'
import FormField from '../molecules/FormField'
import VitalSpinner from '../atoms/VitalSpinner'
import SignInCardsImage from '../molecules/SignInCardsImage'
import ContentContainer from '../atoms/ContentContainer'

// TODO: REMOVE AFTER BETA

const CustomCode: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showSpinner, setShowSpinner] = useVitalSpinner(true, { withScroll: false })
  const { vitalStats, setVitalStats, isNewUser, isPasswordReset } = useContext(CurrentUserContext)
  const { logout } = useContext(AuthContext)
  const { fonts } = useTheme()
  const history = useHistory()
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    scrollToTop()
  }, [])

  useEffect(() => {
    setShowSpinner(isLoading)
  }, [isLoading])

  useEffect(() => {
    if (isNewUser || isPasswordReset) {
      history.push(paths.setPassword.path)
    }
  }, [isNewUser, isPasswordReset])

  useEffect(() => {
    if (!vitalStats) {
      getVitalStats()
    }
  }, [vitalStats])

  useEffect(() => {
    if (vitalStats && !!vitalStats.customCode) {
      history.push(paths.dashboard.path)
    }
  }, [vitalStats])

  const getVitalStats = async () => {
    setIsLoading(true)
    try {
      const memberRetrieveResponse = await memberRetrieve()
      if (memberRetrieveResponse.status === 401) {
        logout()
      } else if (memberRetrieveResponse.status === 200) {
        const responseJSON = await memberRetrieveResponse.json()
        const vitalStats = responseJSON.data?.Stats
        const user = responseJSON.data?.User
        const settings = responseJSON.data?.Settings
        if (vitalStats !== null && user !== null) {
          setVitalStats({
            sharedOnFacebook: vitalStats?.SharedOnFacebook ?? false,
            sharedOnTwitter: vitalStats?.SharedOnTwitter ?? false,
            sharedOnLinkedin: vitalStats?.SharedOnLinkedIn ?? false,
            primaryCode: user?.CodePrimary,
            customCode: user?.CodeCustom,
            vitalScore: vitalStats?.VitalScorePending,
            numberOfShares: vitalStats?.NumShares ?? 0,
            numberOfSignups: vitalStats?.NumSignups ?? 0,
            preferredCardColor: settings?.PreferredCardColor,
            waitlistReferrals: vitalStats?.WaitlistReferrals ?? 0,
          })
        }
      } else {
        logout()
      }
    } catch (err) {
      logout()
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (!!bagRef.current?.values.code) {
      setIsLoading(true)
      try {
        const updateCustomCodeResponse = await updateCustomCode(bagRef.current?.values.code)
        if (updateCustomCodeResponse.status === 401) {
          logout()
        } else if (updateCustomCodeResponse.status === 200) {
          setVitalStats({
            ...vitalStats!,
            customCode: bagRef.current?.values.code,
          })
          setIsLoading(false)
          history.push(paths.dashboard.path)
        } else {
          setIsLoading(false)
          bagRef.current.setFieldError('code', 'This code is unavailable. Please try again.')
        }
      } catch (err) {
        setIsLoading(false)
        bagRef.current.setFieldError('code', 'An unexpected error occured. Please try again.')
      }
    }
  }

  return (
    <ContentContainer px={0}>
      <Flex flexDirection="column" justifyContent="space-between" flex={1}>
        <VitalSpinner show={showSpinner} ease />
        {isLoading && !vitalStats && <Box height="100vh" backgroundColor="white" />}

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
            initialValues={{ email: '', password: '' } as IFormValues}
            validationSchema={Y.object().shape({
              code: Y.string()
                .required('Code is required')
                .min(3, 'Code must be at least 3 characters.')
                .max(15, 'Code cannot exceed 15 characters.')
                .matches(/^[aA-zZ0-9\s]+$/, 'Code must only contain letters and numbers.'),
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
                  maxWidth={['100%', '100%', '100%', '100%', '600px', '400px']}
                >
                  <Text mb={3}>
                    <h2>Create your code</h2>
                  </Text>

                  <Text
                    fontFamily={fonts.secondary}
                    fontSize={['16px', '16px', '20px']}
                    color="#4B4B4B"
                    lineHeight="36px"
                  >
                    You can only do this once. Your old code will still work. Your new code must be
                    3-15 characters and only letters and number.
                  </Text>
                  <Flex flexDirection="column" pt={5}>
                    <FormField formikBag={formikBag} name="code" label="Code" />
                    <Button
                      mt={5}
                      onClick={formikBag.submitForm}
                      width="120px"
                      fontSizeOverride="16px"
                      height="40px"
                    >
                      Create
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

export default CustomCode
