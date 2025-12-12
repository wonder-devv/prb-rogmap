import React, { useState, useEffect, useContext } from 'react'
import {
  convertApplicantToMember,
  experianEnroll,
  getLinkToken,
  savePlaidData,
} from '../../utils/api'
import ApplicationButton from '../molecules/ApplicationButton'
import { encryptStorage } from '../../utils/storage'
import { ApplicationContext, sections } from '../../contexts/ApplicationContext'
import { Maybe } from '../../types'
import PlaidLinkComponent, { RenderButtonProps } from './PlaidLinkComponent'

export interface PlaidDecisionData {
  applicantsId: Maybe<string>
  bankLogoBlob: Maybe<string>
  institutionName: Maybe<string>
  supportsAuth: Maybe<boolean>
  decisionData: {
    decision: Maybe<'REJECT' | 'ACCEPT'>
    offer: Maybe<string>
  }
  usedPlaid: boolean
  mask: Maybe<string>
}

const PlaidLink: React.FC = () => {
  const {
    formData,
    setCurrentSectionId,
    setApplicationLoading,
    setShowErrorModal,
    showErrorModalWithRetry,
    ApplicantsIdRef,
    BankDataRef,
    ApprovedOfferRef,
    MemberDataRef,
    redirectData,
    resetRedirectData,
  } = useContext(ApplicationContext)
  const applicantsId = ApplicantsIdRef.current
  const { token, receivedRedirectUri } = redirectData
  const [status, setStatus] = useState('idle')
  const [tokens, setTokens] = useState({
    linkToken: '',
    publicToken: '',
    accessToken: '',
    accountId: '',
    institutionId: '',
    accountMask: '',
  })

  useEffect(() => {
    const createLinkToken = async () => {
      try {
        const linkToken = await getLinkToken(applicantsId)
        if (!linkToken) {
          throw new Error('Failed to obtain link token!')
        }
        encryptStorage.setItem('link_token', linkToken)
        setTokens((st) => ({ ...st, linkToken: linkToken }))
      } catch (error) {
        showErrorModalWithRetry({ open: true, func: () => createLinkToken() })
        console.error(error)
      }
    }
    !token && createLinkToken()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setShowErrorModal, token])

  useEffect(() => {
    !token &&
      encryptStorage.setItem(
        'application_form_values',
        JSON.stringify({ ...formData, applicantsId }),
      )
  }, [token, formData, applicantsId])

  useEffect(() => {
    setApplicationLoading(status === 'loading')
    return () => {
      setApplicationLoading(false)
    }
  }, [status, setApplicationLoading])

  useEffect(() => {
    async function storeApplicantData() {
      setStatus('loading')
      try {
        const data = await savePlaidData({
          PublicToken: tokens.publicToken,
          AccountPlaidId: tokens.accountId,
          InstitutionId: tokens.institutionId,
          ApplicantsId: applicantsId,
        })
        console.log({ tokens })
        if (!data?.decisionData) {
          setStatus('idle')
          showErrorModalWithRetry({ open: true, func: () => storeApplicantData() })
        } else {
          //usedPlaid tells the backend to store PlaidAccessToken etc. on Applicant in DB
          goToNextSection({ ...data, mask: tokens.accountMask, usedPlaid: true })
        }
      } catch (error) {
        setStatus('idle')
        console.error(error)
      }
    }
    console.log({ publicToken: tokens.publicToken, tokens })
    !!tokens.publicToken && storeApplicantData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokens.publicToken])

  const bypassPlaid = async () => {
    setStatus('loading')
    try {
      const data = await savePlaidData({ ApplicantsId: applicantsId })
      //usedPlaid tells the backend to store PlaidAccessToken etc. on Applicant in DB
      goToNextSection({ ...data, mask: '0000', usedPlaid: true })
    } catch (error) {
      setStatus('idle')
      console.error(error)
    }
  }

  const handleAccepted = async (data: PlaidDecisionData, callback?: () => void) => {
    const { offer } = data?.decisionData
    const applicantsId = data?.applicantsId ?? ApplicantsIdRef.current
    if (!applicantsId) throw new Error('An unexpected error occurred. [No ApplicantsId]')
    const { usersId, isActive } = await convertApplicantToMember(applicantsId)
    experianEnroll(usersId)
    //Store the returned plaid data onto BankDataRef for the KeepPlaidBankModal
    //To show the icon and account number mask
    BankDataRef.current = data
    ApprovedOfferRef.current = offer

    //Store MembersId in a ref so that we can pass it through to the Approved page
    //to send the SMS/Email messages and save the data if they click the Plaid modal
    MemberDataRef.current = { usersId, isActive }
    callback?.()
    setCurrentSectionId(sections.APPROVED)
  }

  const goToNextSection = async (data: PlaidDecisionData) => {
    console.log(data)
    const { decision } = data?.decisionData
    if (!!decision) resetRedirectData() //this might not need to be here... need to test further
    switch (decision) {
      case 'REJECT':
        setStatus('idle')
        setCurrentSectionId(sections.DENIED)
        break
      case 'ACCEPT':
        try {
          await handleAccepted(data, () => setStatus('idle'))
          break
        } catch (error) {
          setStatus('idle')
          showErrorModalWithRetry({ open: true, func: async () => await handleAccepted(data) })
          console.log(error)
          break
        }
      default:
        break
    }
  }

  return token ?? tokens?.linkToken ? (
    <PlaidLinkComponent
      renderButton={({ onClick, disabled }: RenderButtonProps) => (
        <ApplicationButton
          onClick={(e) => {
            process.env.REACT_APP_BYPASS_PLAID === 'true' ? bypassPlaid() : onClick(e)
          }}
          disabled={!!token || status === 'loading' || disabled}
          text={status === 'loading' ? 'Processing...' : 'Continue'}
        />
      )}
      token={token ?? tokens.linkToken}
      setTokens={setTokens}
      isRedirect={!!token && !!receivedRedirectUri}
      receivedRedirectUri={receivedRedirectUri}
    />
  ) : (
    <ApplicationButton onClick={() => {}} disabled text={'Continue'} />
  )
}

export default PlaidLink
