import React, { useEffect, useRef } from 'react'
import * as Y from 'yup'
import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import { useTimer } from '../../hooks/useTimer'
import FormField from './FormField'
import { IFormValues } from '../../types'
import { Formik, FormikProps } from 'formik'
import Button from '../atoms/Button'
import { styled } from '../../styles/settings'
import { ButtonProps } from '@chakra-ui/react'
import { useHistory } from 'react-router'

interface IVerifyOtpModalProps {
  open: boolean
  sendOtp: (to: string) => void
  verifyOtp: (to: string, code: string) => void
  otpStatus: Record<string, string>
  updateOtpStatus: (newStatus: Record<string, string>) => void
  setShowOtpModal: React.Dispatch<React.SetStateAction<boolean>>
  goToNextSection: () => void
}

const ResendButton = styled(Text)<ButtonProps>`
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
`

const VerifyOtpModal: React.FC<IVerifyOtpModalProps> = ({
  open,
  sendOtp,
  verifyOtp,
  otpStatus,
  updateOtpStatus,
  setShowOtpModal,
  goToNextSection,
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  const history = useHistory()
  const { count: resendTimer, startTimer, stopTimer } = useTimer(90, open)
  const bagRef = useRef<FormikProps<IFormValues>>()

  useEffect(() => {
    switch (otpStatus.status) {
      case 'verified':
        stopTimer()
        break
      case 'error':
        bagRef?.current?.setFieldError?.('otp', 'Invalid code')
        updateOtpStatus({ status: 'idle' })
        break
      default:
        break
    }
  }, [otpStatus, stopTimer, bagRef, updateOtpStatus])

  const getResendButtonText = () => {
    return otpStatus.status === 'sending'
      ? 'Sending...'
      : resendTimer > 0
      ? `Resend code in ${resendTimer} ${resendTimer === 1 ? 'second' : 'seconds'}`
      : 'Resend code'
  }

  const resendOtp = () => {
    startTimer()
    const phoneNumber = otpStatus?.data
    console.log({ phoneNumber })
    sendOtp(phoneNumber)
  }

  const verifyOTP = (formikBag: FormikProps<IFormValues>) => {
    const phoneNumber = otpStatus?.data
    console.log({ phoneNumber })
    if (!!formikBag?.values['otp']) verifyOtp(phoneNumber, formikBag?.values['otp'])
  }

  const closeModal = () => {
    if (otpStatus.status === 'verified') {
      stopTimer()
      setShowOtpModal(false)
      goToNextSection()
    } else if (otpStatus.status === 'cancel') {
      stopTimer()
      history.push('/')
      setShowOtpModal(false)
    } else {
      updateOtpStatus({ status: 'cancel' })
    }
  }

  const isResendButtonDisabled = otpStatus.status === 'sending' || resendTimer > 0
  const isNextButtonDisabled = (formikBag: FormikProps<IFormValues>) =>
    otpStatus.status === 'verifying' || !formikBag?.isValid || !formikBag?.values['otp']
  return (
    <Formik
      initialValues={{ otp: '' } as IFormValues}
      validationSchema={Y.object().shape({
        otp: Y.string()
          .matches(/^[0-9]{6}$/, 'Please enter verification code')
          .required('Please enter verification code'),
      })}
      onSubmit={() => console.log('submitting')}
    >
      {(formikBag) => {
        bagRef.current = formikBag
        return (
          <CustomModal open={open} onClose={closeModal} width="620px" height="auto">
            {otpStatus.status === 'verified' ? (
              <Flex flexDirection="column" alignItems="center" my={6}>
                <Icon icon={icons['ic_check_large']} ignoreWrapper height={57} />
                <Text
                  textAlign="center"
                  fontFamily={fonts.primary}
                  fontSize={fontSizes[1]}
                  mt={8}
                  mb={4}
                  pb={2}
                  maxWidth={200}
                >
                  Phone number verified successfully.
                </Text>

                <Button mx="auto" maxWidth={142} maxHeight={42} onClick={closeModal}>
                  <Text fontSize={fontSizes[0]}>Next</Text>
                </Button>
              </Flex>
            ) : otpStatus.status === 'cancel' ? (
              <Flex flexDirection="column" alignItems="center" my={6}>
                <Icon icon={icons['ic_warning']} ignoreWrapper height={58} />
                <Text
                  textAlign="center"
                  fontFamily={fonts.primary}
                  fontSize={fontSizes[1]}
                  mt={4}
                  mb={3}
                  maxWidth={375}
                >
                  By choosing not to enter the verification code, you will be unable to proceed with
                  your application.
                </Text>
                <Text
                  textAlign="center"
                  fontFamily={fonts.secondary}
                  fontSize={fontSizes[0]}
                  mb={5}
                  maxWidth={175}
                >
                  What would you like to do?
                </Text>
                <Button mx="auto" maxHeight={42} mb={4} onClick={resendOtp}>
                  <Text fontSize={fontSizes[0]}>Resend code and continue</Text>
                </Button>
                <Button mx="auto" variant="secondary" maxHeight={42} onClick={closeModal}>
                  <Text fontSize={fontSizes[0]}>Exit the application</Text>
                </Button>
              </Flex>
            ) : (
              <Flex flexDirection="column" alignItems="center" my={6}>
                <Icon icon={icons['ic_chat_bubble']} ignoreWrapper height={63} />
                <Text
                  textAlign="center"
                  fontFamily={fonts.primary}
                  fontSize={fontSizes[1]}
                  my={2}
                  py={1}
                  mx={4}
                  maxWidth={275}
                >
                  For your security, we need to verify your phone number.
                </Text>
                <Text
                  textAlign="center"
                  fontFamily={fonts.secondary}
                  fontSize={fontSizes[0]}
                  mx={4}
                  mb={2}
                  pb={1}
                  maxWidth={175}
                >
                  Please enter the verification code we just sent you.
                </Text>
                <Flex mb={3} width={300}>
                  <FormField
                    formikBag={formikBag}
                    name={'otp'}
                    label={'Verification code'}
                    type={'otp'}
                    marginBottom={16}
                  />
                </Flex>
                <Flex alignItems="baseline" mb={3}>
                  <ResendButton
                    fontFamily={fonts.secondary}
                    fontSize={fontSizes[0]}
                    color={isResendButtonDisabled ? colors.fontTertiary : colors.linkBlue}
                    onClick={!isResendButtonDisabled ? resendOtp : () => {}}
                    disabled={isResendButtonDisabled}
                  >
                    {getResendButtonText()}
                  </ResendButton>
                  {!isResendButtonDisabled ? (
                    <Icon
                      icon={icons['ic_arrow_right_blue']}
                      ignoreWrapper
                      height={6}
                      wrapperStyle={{ marginLeft: 8 }}
                    />
                  ) : null}
                </Flex>
                <Button
                  mx="auto"
                  maxWidth={142}
                  maxHeight={42}
                  onClick={() => !isNextButtonDisabled(formikBag) && verifyOTP(formikBag)}
                  disabled={isNextButtonDisabled(formikBag)}
                >
                  <Text fontSize={fontSizes[0]}>Next</Text>
                </Button>
              </Flex>
            )}
          </CustomModal>
        )
      }}
    </Formik>
  )
}

export default VerifyOtpModal
