import { useState } from 'react'
import { useHistory } from 'react-router'
import { ErrorModalRetry } from '../components/molecules/GeneralErrorModal'
import { FormData, sections } from '../contexts/ApplicationContext'
import { Maybe } from '../types'
import { KVP, Ref, SetState } from '../types/aliases'
import { convertApplicantToMember, experianEnroll, submitFormToInstnt } from '../utils/api'
import { formatPhone } from '../utils/formatting'
import { toggleIntercomIcon } from '../utils/helpers'
import { useDocV } from './useDocV'

interface IUseInstntProps {
  formData: FormData
  setShowErrorModal: SetState<boolean>
  showErrorModalWithRetry: ({ open, func }: ErrorModalRetry) => void
  setApplicationLoading: SetState<boolean>
  setCurrentSectionId: SetState<sections>
  ApplicantsIdRef: Ref<Maybe<string>>
  MemberDataRef: Ref<Maybe<KVP>>
  ApprovedOfferRef: Ref<Maybe<string>>
}

export const useInstnt = ({
  formData,
  setShowErrorModal,
  showErrorModalWithRetry,
  setCurrentSectionId,
  setApplicationLoading,
  ApplicantsIdRef,
  MemberDataRef,
  ApprovedOfferRef,
}: IUseInstntProps) => {
  const [instnt, setInstnt] = useState<any>(null) // Instnt object
  const [instntInitAttempts, setInstntInitAttempts] = useState(0)
  const [showOtpModal, setShowOtpModal] = useState(false)
  const [otpStatus, setOtpStatus] = useState<Record<string, string>>({ status: 'idle' })
  const { documentData, setDocumentData, docVHandler, isDocVButtonDisabled, handleDocVBack } =
    useDocV(instnt, setApplicationLoading, showErrorModalWithRetry)
  const history = useHistory()

  const instntEventHandler = async (event: any) => {
    console.log({ event })
    switch (event.type) {
      case 'transaction.initiated':
        setInstnt(event.data.instnt)
        setApplicationLoading(false)
        break
      case 'document.captured':
        docVHandler({
          action: 'capture_file',
          value: {
            result: event.data.captureResult.result,
            type: event.data?.documentSettings?.documentSide
              ? `document${event.data.documentSettings.documentSide}Image`
              : 'selfieImage',
            ApplicantsId: ApplicantsIdRef.current,
          },
          instntEvent: event,
        })

        // If necesary capture the setting and results for further review before upload
        // setDocumentSettings(event.data.documentSettings)
        // setCaptureResult(event.data.captureResult)
        // handleNext()
        break
      case 'document.capture-cancelled':
        docVHandler({ action: 'disable_capture' })
        toggleIntercomIcon({ show: true })
        // Reset any relevant settings
        // handleBack()
        break
      case 'document.uploaded':
        // Trigger docVerification when all uploads are done
        // if (activeStepRef.current >= 12) {
        // instntRef.current.verifyDocuments(documentType)
        // instntRef.current.submitData(instntRef.current.formData)
        // handleNext()
        // }
        break
      case 'transaction.processed':
        // setDecision(event.data.decision)
        // handleNext()
        break
      case 'otp.sent':
        updateOtpStatus({ status: 'sent' })
        // setDecision(event.data.decision)
        // handleNext()
        break
      case 'otp.verified':
        updateOtpStatus({ status: 'verified' })
        // setDecision(event.data.decision)
        // handleNext()
        break
      case '.error':
      case event.type.match(/.error/)?.input:
        if (event.type === 'otp.error') updateOtpStatus({ status: 'error' })
        console.log('Received instnt error event: ' + event.type)
        if (event.type === 'transaction.error' && !instnt) {
          showErrorModalWithRetry({
            open: true,
            func: () => {
              setApplicationLoading(true)
              setInstntInitAttempts((st) => st + 1)
            },
            onCancel: () => history.push('/'),
          })
          setApplicationLoading(false)
        }
        toggleIntercomIcon({ show: true })
        // setMessage(event.data)
        // setShowMessageDrawer(true)
        break
      default:
        console.log('unhandled instnt event ', event)
    }
  }

  const submitInstntForm = async () => {
    setApplicationLoading(true)
    try {
      await submitFormToInstnt(
        instnt,
        { ...formData, applicantsId: ApplicantsIdRef.current },
        handleInstntResponse,
      )
    } catch (error) {
      setApplicationLoading(false)
      setShowErrorModal(true)
      console.error(error)
    }
  }

  const handleInstntResponse = async (error: any, data: any) => {
    console.log(data)
    if (error) {
      setApplicationLoading(false)
      setShowErrorModal(true)
      throw error
    }
    if (data) {
      const { applicantsId, decision, doDocV, offer } = data
      ApplicantsIdRef.current = applicantsId
      ApprovedOfferRef.current = offer
      if (!!doDocV) {
        setCurrentSectionId(sections.DOCUMENT_VERIFICATION)
      } else {
        switch (decision) {
          case 'ACCEPT':
            try {
              const { usersId, isActive } = await convertApplicantToMember(applicantsId)
              MemberDataRef.current = { usersId, isActive }
              experianEnroll(usersId)
              setCurrentSectionId(sections.APPROVED)
              break
            } catch (error) {
              setShowErrorModal(true)
              break
            }
          case 'REJECT':
            //[take user to reject page]
            setCurrentSectionId(sections.DENIED)
            break
          case 'REVIEW':
            //Need to route to other page for further review but pretty much rejected
            //(This could only happen when the applicant has already gone through DocV, but still got REVIEW back)
            setCurrentSectionId(sections.DENIED)
            break
          case 'PLAID':
            setCurrentSectionId(sections.BANKING_HISTORY)
            break
          default:
            console.log('DEFAULT')
            break
        }
      }
    }

    setApplicationLoading(false)
  }

  const sendOtp = (to: string) => {
    !showOtpModal && setShowOtpModal(true)
    updateOtpStatus({ status: 'sending', data: to })
    instnt?.sendOTP(formatPhone(to, true))
  }

  const verifyOtp = (to: string, code: string) => {
    updateOtpStatus({ status: 'verifying' })
    instnt?.verifyOTP(formatPhone(to, true), code)
  }

  const updateOtpStatus = (newStatus: Record<string, string>) => {
    setOtpStatus((st) => ({
      ...st,
      status: newStatus.status ?? st.status,
      data: newStatus.data ?? st.data,
    }))
  }

  return {
    instnt,
    instntEventHandler,
    submitInstntForm,
    showOtpModal,
    sendOtp,
    verifyOtp,
    otpStatus,
    updateOtpStatus,
    setShowOtpModal,
    docVHandler,
    isDocVButtonDisabled,
    documentData,
    setDocumentData,
    handleDocVBack,
    instntInitAttempts,
  }
}
