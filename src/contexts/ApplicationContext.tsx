import React, { ReactElement, useEffect, useRef, useState } from 'react'
import Agreement from '../components/organisms/ApplicationSections/Agreement'
import Approved from '../components/organisms/ApplicationSections/Approved'
import DocVerify from '../components/organisms/ApplicationSections/DocVerify'
import Income from '../components/organisms/ApplicationSections/Income'
import PersonalInformation from '../components/organisms/ApplicationSections/PersonalInformation'
import Rejected from '../components/organisms/ApplicationSections/Rejected'
import Security from '../components/organisms/ApplicationSections/Security'
import Plaid from '../components/organisms/ApplicationSections/Plaid'
import { DocVSteps, IDocumentData, TDocVHandlerProps } from '../hooks/useDocV'
import { useInstnt } from '../hooks/useInstnt'
import { IRedirectData, useRedirectData } from '../hooks/useRedirectData'
import { useVitalSpinner } from '../hooks/useVitalSpinner'
import { KVP, Maybe, Ref, SetState } from '../types/aliases'
import { scrollToTop } from '../utils/helpers'
import { PlaidDecisionData } from '../components/atoms/PlaidLink'
import { encryptStorage } from '../utils/storage'
import { ErrorModalRetry } from '../components/molecules/GeneralErrorModal'

export enum sections {
  PERSONAL_INFORMATION = 1,
  INCOME,
  SECURITY,
  TERMS,
  DOCUMENT_VERIFICATION,
  BANKING_HISTORY,
  APPROVED,
  DENIED,
}

export const logoProgressValues = {
  [sections.PERSONAL_INFORMATION]: 565,
  [sections.INCOME]: 525,
  [sections.SECURITY]: 420,
  [sections.TERMS]: 100,
  [sections.DOCUMENT_VERIFICATION]: 600, //Needs to change with each step
  [sections.BANKING_HISTORY]: 600,
  [sections.APPROVED]: 0,
  [sections.DENIED]: 0,
}

export const sectionComponents: Record<sections, React.FC> = {
  [sections.APPROVED]: Approved,
  [sections.BANKING_HISTORY]: Plaid,
  [sections.DENIED]: Rejected,
  [sections.DOCUMENT_VERIFICATION]: DocVerify,
  [sections.INCOME]: Income,
  [sections.PERSONAL_INFORMATION]: PersonalInformation,
  [sections.SECURITY]: Security,
  [sections.TERMS]: Agreement,
}

// TODO: move Employment & FormData to the types folder after cleanup

export type Employment = {
  employmentStartingDate: string
  annualIncome: string
  isSelfEmployed: boolean
}

// Storing all the data that will be sent to APIs (still need to add the rest here, but this is for what components have been built so far)
export type FormData = {
  applicantsId?: Maybe<string>
  firstName: string
  middleName: Maybe<string>
  lastName: string
  dateOfBirth: string
  email: string
  phoneNumber: string
  street1: string
  street2: Maybe<string>
  city: string
  state: string
  state_short: string
  zip: string
  employment: Employment[]
  ssn: string
  activeDutyMember: Maybe<boolean>
}

interface IProps {
  children: ReactElement
}

export interface INewMemberData {
  usersId?: string
  isActive?: boolean
}

interface IApplicationState {
  instnt: Maybe<any>
  currentSectionId: sections
  personalInfoSectionDone: boolean
  acceptedCardAgreement: boolean
  showErrorModal: boolean
  applicationLoading: boolean
  formData: FormData
  showBackButton: boolean
  showPersonalInfoModal: Maybe<boolean>
  onBackButtonClick: Maybe<() => void>
  setCurrentSectionId: SetState<sections>
  setPersonalInfoSectionDone: SetState<boolean>
  setAcceptedCardAgreement: SetState<boolean>
  setShowErrorModal: SetState<boolean>
  setApplicationLoading: SetState<boolean>
  setFormData: SetState<FormData>
  setShowBackButton: SetState<boolean>
  setOnBackButtonClick: SetState<Maybe<() => () => void>>
  handleBackButtonClick: () => void
  setShowPersonalInfoModal: SetState<Maybe<boolean>>
  instntEventHandler: (event: any) => Promise<void>
  submitInstntForm: () => Promise<void>
  ApplicantsIdRef: Ref<Maybe<string>>
  ApprovedOfferRef: Ref<Maybe<string>>
  BankDataRef: Ref<Maybe<PlaidDecisionData>>
  MemberDataRef: Ref<Maybe<INewMemberData>>
  errorModalRetryData: ErrorModalRetry
  setErrorModalRetryData: SetState<ErrorModalRetry>
  showErrorModalWithRetry: ({ open, func }: ErrorModalRetry) => void
  redirectData: IRedirectData
  resetRedirectData: () => void
  showKeepPlaidBankModal: boolean
  documentData: IDocumentData
  setDocumentData: SetState<IDocumentData>
  docVHandler: TDocVHandlerProps
  isDocVButtonDisabled: (documentData: IDocumentData) => boolean
  handleDocVBack: () => void
  otpStatus: KVP
  showOtpModal: boolean
  setShowOtpModal: SetState<boolean>
  sendOtp: (to: string) => void
  verifyOtp: (to: string, code: string) => void
  updateOtpStatus: (newStatus: KVP) => void
  instntInitAttempts: number
}

const defaultApplicationState: IApplicationState = {
  instnt: null,
  currentSectionId: sections.PERSONAL_INFORMATION,
  personalInfoSectionDone: false,
  acceptedCardAgreement: false,
  showErrorModal: false,
  applicationLoading: false,
  formData: {
    firstName: '',
    middleName: null,
    lastName: '',
    dateOfBirth: '',
    email: '',
    phoneNumber: '',
    street1: '',
    street2: null,
    city: '',
    state: '',
    state_short: '',
    zip: '',
    employment: [
      {
        employmentStartingDate: '',
        annualIncome: '',
        isSelfEmployed: false,
      },
    ],
    ssn: '',
    activeDutyMember: false,
  },
  showBackButton: false,
  onBackButtonClick: null,
  showPersonalInfoModal: null,
  setCurrentSectionId: (): void => {},
  setPersonalInfoSectionDone: (): void => {},
  setAcceptedCardAgreement: (): void => {},
  setShowErrorModal: (): void => {},
  setApplicationLoading: (): void => {},
  setFormData: (): void => {},
  setShowBackButton: (): void => {},
  setOnBackButtonClick: (): void => {},
  handleBackButtonClick: (): void => {},
  setShowPersonalInfoModal: (): void => {},
  instntEventHandler: async (event: any): Promise<any> => {},
  submitInstntForm: async (): Promise<void> => {},
  ApplicantsIdRef: { current: '' },
  ApprovedOfferRef: { current: '' },
  BankDataRef: {
    current: {
      applicantsId: null,
      bankLogoBlob: null,
      institutionName: null,
      supportsAuth: null,
      decisionData: { decision: null, offer: null },
      usedPlaid: false,
      mask: null,
    },
  },
  MemberDataRef: { current: {} },
  errorModalRetryData: { open: false, func: null },
  setErrorModalRetryData: (): void => {},
  showErrorModalWithRetry: (): void => {},
  redirectData: {},
  resetRedirectData: (): void => {},
  showKeepPlaidBankModal: false,
  documentData: {
    step: DocVSteps.START,
    documents: {},
    captureEnabled: false,
  },
  setDocumentData: (): void => {},
  docVHandler: ({ action, value, instntEvent }): void => {},
  isDocVButtonDisabled: (): boolean => false,
  handleDocVBack: (): void => {},
  otpStatus: { status: 'idle' },
  showOtpModal: false,
  setShowOtpModal: (): void => {},
  sendOtp: (to: string): void => {},
  verifyOtp: (to: string, code: string): void => {},
  updateOtpStatus: (newStatus: KVP) => {},
  instntInitAttempts: 0,
}

export const ApplicationProvider = ({ children }: IProps) => {
  const { redirectData, resetRedirectData } = useRedirectData()
  const [currentSectionId, setCurrentSectionId] = useState(
    !!redirectData?.token && !!redirectData?.receivedRedirectUri
      ? sections.BANKING_HISTORY
      : sections.PERSONAL_INFORMATION,
  )
  const [personalInfoSectionDone, setPersonalInfoSectionDone] = useState<boolean>(false)
  const [acceptedCardAgreement, setAcceptedCardAgreement] = useState<boolean>(false)
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [errorModalRetryData, setErrorModalRetryData] = useState<ErrorModalRetry>({
    open: false,
    func: null,
    onCancel: null,
  })

  const showErrorModalWithRetry = ({ open = false, func, onCancel }: ErrorModalRetry) => {
    setErrorModalRetryData({ open, func, onCancel })
  }

  const [showKeepPlaidBankModal, setShowKeepPlaidBankModal] = useState(false)
  const [applicationLoading, setApplicationLoading] = useVitalSpinner(false, {
    withScroll: false,
  })

  // Have this as Maybe<boolean> so we know if the user has already seen it before. If the value is null, it has not been presented to user.
  // vs if the value is false, it has been presented to user but user closed it. This will prevent it from showing up every time if the user
  // goes back to the first step of the flow where it is shown (unless of course they referesh)
  const [showPersonalInfoModal, setShowPersonalInfoModal] = useState<Maybe<boolean>>(null)

  // Can use this to control hiding it outside of application or turning it off on certain steps
  // (when the step that doesn't have the button is rendered, we can just set this false and reset to true when re-enabled)

  const [showBackButton, setShowBackButton] = useState(false)

  // We can use this to set a unique back button handler for each step in the application flow. The below "handleBackButtonClick" function
  // is what is called by the back button in LogoHeader - first check if there is a handler set here, otherwise
  // default to going back to previous step
  // (see PersonalInformation for an example for setting handler)
  // important to remember to reset back to null when component is dismounted (when going to next step)
  const [onBackButtonClick, setOnBackButtonClick] = useState<Maybe<() => () => void>>(null)

  const [formData, setFormData] = useState<FormData>(
    redirectData?.storedFormData ?? {
      firstName: '',
      middleName: null,
      lastName: '',
      dateOfBirth: '',
      email: '',
      phoneNumber: '',
      street1: '',
      street2: null,
      city: '',
      state: '',
      state_short: '',
      zip: '',
      employment: [
        {
          employmentStartingDate: '',
          annualIncome: '',
          isSelfEmployed: false,
        },
      ],
      ssn: '',
      activeDutyMember: false,
    },
  )

  const ApprovedOfferRef = useRef<Maybe<string>>(null)
  const ApplicantsIdRef = useRef<Maybe<string>>(redirectData?.storedFormData?.applicantsId ?? null)
  const BankDataRef = useRef<Maybe<PlaidDecisionData>>(null)
  const MemberDataRef = useRef<Maybe<KVP>>(null)
  const redirectedRef = useRef(false)

  const {
    instnt,
    instntEventHandler,
    submitInstntForm,
    documentData,
    setDocumentData,
    docVHandler,
    isDocVButtonDisabled,
    handleDocVBack,
    otpStatus,
    showOtpModal,
    setShowOtpModal,
    sendOtp,
    verifyOtp,
    updateOtpStatus,
    instntInitAttempts,
  } = useInstnt({
    formData,
    setShowErrorModal,
    showErrorModalWithRetry,
    setApplicationLoading,
    setCurrentSectionId,
    ApplicantsIdRef,
    MemberDataRef,
    ApprovedOfferRef,
  })

  useEffect(() => {
    scrollToTop()
    if (
      currentSectionId === sections.APPROVED &&
      !!BankDataRef.current &&
      !!BankDataRef.current?.supportsAuth
    ) {
      setShowKeepPlaidBankModal(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSectionId])

  useEffect(() => {
    if (!!redirectData?.storedFormData) {
      setFormData(redirectData?.storedFormData)
      //remove token and redirectUri from location.state to reset form & currentSection on page reload
      encryptStorage.removeItem('application_form_values')
      window.history.replaceState(null, '')
    }
  }, [redirectData?.storedFormData])

  useEffect(() => {
    if (!!redirectData.token && !redirectedRef.current) {
      resetRedirectData()
      setCurrentSectionId(sections.BANKING_HISTORY)
      redirectedRef.current = true
    }
  }, [redirectData, resetRedirectData])

  useEffect(() => {
    ApplicantsIdRef.current =
      ApplicantsIdRef.current ??
      formData?.applicantsId ??
      redirectData?.storedFormData?.applicantsId
  }, [formData, redirectData?.storedFormData, ApplicantsIdRef])

  useEffect(() => {
    !!errorModalRetryData?.open && setShowErrorModal(true)
    return () => {
      setShowErrorModal(false)
    }
  }, [errorModalRetryData])

  const handleBackButtonClick = () =>
    onBackButtonClick ? onBackButtonClick() : setCurrentSectionId(currentSectionId - 1)

  return (
    <ApplicationContext.Provider
      value={{
        instnt,
        currentSectionId,
        personalInfoSectionDone,
        acceptedCardAgreement,
        showErrorModal,
        applicationLoading,
        formData,
        showBackButton,
        showPersonalInfoModal,
        onBackButtonClick,
        setCurrentSectionId,
        setPersonalInfoSectionDone,
        setAcceptedCardAgreement,
        setShowErrorModal,
        setApplicationLoading,
        setFormData,
        setShowBackButton,
        setOnBackButtonClick,
        handleBackButtonClick,
        setShowPersonalInfoModal,
        instntEventHandler,
        submitInstntForm,
        ApplicantsIdRef,
        ApprovedOfferRef,
        BankDataRef,
        MemberDataRef,
        errorModalRetryData,
        setErrorModalRetryData,
        showErrorModalWithRetry,
        redirectData,
        resetRedirectData,
        showKeepPlaidBankModal,
        documentData,
        setDocumentData,
        docVHandler,
        isDocVButtonDisabled,
        handleDocVBack,
        otpStatus,
        showOtpModal,
        setShowOtpModal,
        sendOtp,
        verifyOtp,
        updateOtpStatus,
        instntInitAttempts,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export const ApplicationContext = React.createContext<IApplicationState>(defaultApplicationState)
