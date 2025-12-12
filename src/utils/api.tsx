import * as apiRoutes from '../constants/routeConst'
import * as apiParams from '../constants/apiParams'
import { DocumentTypes } from '../hooks/useDocV'
import { get, post } from './requests'
import { getReferralCode, getUtmMedium } from './referrals'
import { FormData as ApplicationFormData } from '../contexts/ApplicationContext'
import { getMonthsSince } from './helpers'
import { Maybe } from '../types'
import ReactGA from 'react-ga'
import { getCookieConsentValue } from 'react-cookie-consent'

const alertPaths = {
  Email: apiRoutes.EMAIL_TEMPLATE_SEND_PATH,
  Sms: apiRoutes.SMS_TEMPLATE_SEND_PATH,
}

const { REACT_APP_BYPASS_INSTNT, REACT_APP_BYPASS_ALCHEMY, REACT_APP_BYPASS_PLAID } = process.env
const BYPASS_INSTNT = REACT_APP_BYPASS_INSTNT === 'true'
const BYPASS_ALCHEMY = REACT_APP_BYPASS_ALCHEMY === 'true'
const BYPASS_PLAID = REACT_APP_BYPASS_PLAID === 'true'

declare global {
  interface Window {
    gtag: any
  }
}

export const checkIfEmailOrPhoneExists = async (param: Record<string, string>) => {
  try {
    const res = await post(apiRoutes.TOKENS_MEMBER_EXISTS_PATH, param, 'APPLICATION')
    const { data } = await res.json()
    return data
  } catch (error) {
    throw error
  }
}

const sendSignupAlerts = async (MembersId: string) => {
  post(alertPaths['Sms'], { MembersId, SmsName: apiParams.NEW_APPLICANT_SMS_NAME }, 'APPLICATION')
  //Removed email as it is now handled by backend - Micro.Token/Member/Create
}

const formatFormDataForInstnt = (formData: ApplicationFormData) => {
  const { lastName, phoneNumber, employment, ...rest } = formData
  return {
    ...rest,
    employment: employment?.map((data) => ({
      annualIncome: data?.annualIncome?.replace(/[$,]/g, ''),
      employmentMonths: getMonthsSince(data?.employmentStartingDate),
      isSelfEmployed: !!data?.isSelfEmployed,
    })),
    ApplicantsId: formData?.applicantsId,
    mobileNumber: phoneNumber?.replace(/[^\d]/g, ''),
    surName: lastName,
    bypass: BYPASS_INSTNT,
    bypassAlchemy: BYPASS_ALCHEMY,
    ReferredByCode: getReferralCode(),
    ReferredBySource: getUtmMedium(),
  }
}

export const submitFormToInstnt = async (
  instnt: any,
  formData: ApplicationFormData,
  onResponse: (error: any, data: any) => void,
) => {
  const dataWithToken = {
    ...formatFormDataForInstnt(formData),
    InstntTxnId: instnt?.instnttxnid,
    form_key:
      process.env.REACT_APP_USE_OTP === 'true'
        ? process.env.REACT_APP_INSTNT_SANDBOX_FORM_ID_OTP!
        : process.env.REACT_APP_INSTNT_SANDBOX_FORM_ID!,
  }
  try {
    const res = await post(apiRoutes.INSTNT_SUBMIT_FORM_PATH, dataWithToken, 'APPLICATION')
    const { data } = await res?.json()
    if (res?.status !== 200) {
      onResponse(data, null)
    } else onResponse(null, data)
  } catch (error) {
    onResponse(error, null)
  }
}

interface IUploadFiles {
  parsedFile: File
  docSuffix: string
}

export const submitDocumentsToInstnt = async (
  instnt: any,
  documentType: DocumentTypes,
  formKey: string,
  Files: IUploadFiles[],
  ApplicantsId?: string,
) => {
  const form = new FormData()
  form.append('formKey', formKey)
  form.append('instnt_token', instnt?.getToken())
  form.append('documentType', documentType)
  form.append('ApplicantsId', ApplicantsId!)
  Files.forEach((file, idx) => {
    form.append(`File_${idx}`, file.parsedFile)
    form.append(`DocType_${idx}`, file.docSuffix)
  })
  try {
    const res = await post(
      apiRoutes.INSTNT_SUBMIT_DOCUMENTS_PATH,
      form,
      'APPLICATION',
      undefined,
      'multipart/form-data',
    )
    const { data } = await res.json()
    ReactGA.event({
      category: 'Application ID Verification',
      label: 'ID Verification - Photo Upload',
      action: '',
    })
    return data
  } catch (error) {
    throw error
  }
}

export const getLinkToken = async (ApplicantsId: Maybe<string> = '') => {
  try {
    const res = await post(
      apiRoutes.PLAID_CREATE_LINK_TOKEN_PATH,
      {
        PlaidProduct: 'assets',
        ApplicantsId,
        RedirectUri: window.location.origin + '/plaid-redirect',
      },
      'APPLICATION',
    )
    const { data } = await res?.json()
    return data?.linkToken
  } catch (error) {
    throw error
  }
}

export const savePlaidData = async (params: Record<string, Maybe<string>>) => {
  try {
    const res = await post(
      apiRoutes.PLAID_SAVE_DATA_PATH,
      { ...params, bypass: BYPASS_PLAID },
      'APPLICATION',
    )
    const { data } = await res.json()
    return data
  } catch (error) {
    throw error
  }
}

export const savePlaidAccounts = async (
  MembersId?: Maybe<string>,
  SaveAsMemberBank: boolean = false,
) => {
  post(
    apiRoutes.PLAID_SAVE_ACCOUNTS_PATH,
    { MembersId, SaveAsMemberBank, WithTransactions: true, bypass: BYPASS_PLAID },
    'APPLICATION',
  )
}

export const convertApplicantToMember = async (applicantsId: string) => {
  try {
    const res = await post(
      apiRoutes.TOKENS_GENERATE_MEMBER_PATH,
      { ApplicantsId: applicantsId },
      'APPLICATION',
    )
    const { data } = await res.json()
    const { usersId, isActive } = data
    if (!usersId) {
      throw new Error('Error saving applicant as a member!')
    }
    if (getCookieConsentValue()) {
      ReactGA.set({ user_id: usersId })
      ReactGA.set({ users_id: usersId })
      window?.gtag('config', 'GA_MEASUREMENT_ID', {
        user_id: usersId,
      })
      window?.gtag('set', 'user_properties', {
        users_id: usersId,
      })
      ReactGA.event({
        category: 'Application Confirmation',
        label: 'Approved',
        action: 'Approved',
        value: usersId,
      })
    }
    sendSignupAlerts(usersId)
    return { usersId, isActive }
  } catch (error) {
    throw error
  }
}

export const experianEnroll = async (MembersId: string) => {
  try {
    await post(apiRoutes.EXPERIAN_ENROLL, { MembersId }, 'APPLICATION')
    await post(apiRoutes.EXPERIAN_CURRENT, { MembersId }, 'APPLICATION')
  } catch (error) {
    console.error(error)
  }
}

// DASHBOARD
export const memberRetrieve = async () => {
  try {
    return await get(apiRoutes.MEMBER_RETRIEVE_PATH)
  } catch (error) {
    throw error
  }
}

export const getLeaderboard = async () => {
  try {
    return await get(apiRoutes.LEADERBOARD_DATA_PATH)
  } catch (error) {
    throw error
  }
}

export const getReferrals = async (pageNumber: number) => {
  try {
    return await post(apiRoutes.REFERRALS_DATA_PATH, { PageNo: pageNumber, PageSize: 50 })
  } catch (error) {
    throw error
  }
}

export const updateCustomCode = async (code: string) => {
  try {
    return await post(apiRoutes.CREATE_CUSTOM_CODE_PATH, { CodeCustom: code })
  } catch (error) {
    throw error
  }
}

export const setCardColor = async (color: string) => {
  try {
    return await post(apiRoutes.SET_PREFERRED_CARD_COLOR_PATH, { Color: color })
  } catch (error) {
    throw error
  }
}

export const setPassword = async (currentPassword: string, newPassword: string) => {
  try {
    return await post(apiRoutes.SET_PASSWORD, {
      CurrentPassword: currentPassword,
      NewPassword: newPassword,
    })
  } catch (error) {
    throw error
  }
}

export const resetPassword = async (email: string) => {
  try {
    return await post(apiRoutes.RESET_PASSWORD, { Email: email }, 'APPLICATION')
  } catch (error) {
    throw error
  }
}

export const getCalculatorVariables = async () => {
  try {
    return await post(apiRoutes.CALCULATOR_VARIABLES_PATH, { GroupName: 'calculator' })
  } catch (error) {
    throw error
  }
}

export const getAnalyticsData = async () => {
  try {
    return await post(apiRoutes.ANALYTICS_DATA_PATH)
  } catch (error) {
    throw error
  }
}

export const verifyLinkedInToken = async (code: string, handleResponse: (data: any) => void) => {
  const request = {
    Code: code,
    RedirectUri: `${window.location.origin}/social-share`,
  }
  try {
    const res = await post(apiRoutes.SOCIAL_SHARE_LINKEDIN_POST, request)
    const { data } = await res.json()

    if (!!data.id) {
      handleResponse({ ...data, success: true })
    } else {
      console.error(data)
      handleResponse({ ...data, error: true })
    }
  } catch (error) {
    throw error
  }
}

export const twitterLogin = async () => {
  try {
    const res = await get(apiRoutes.SOCIAL_SHARE_TWITTER_REQUEST_TOKEN)
    const { data } = await res.json()

    if (!data?.OAuthToken) {
      throw new Error('Error obtaining OAuth Token')
    }
    window.location.href = `${apiRoutes.SOCIAL_SHARE_TWITTER_OAUTH_URL}?oauth_token=${data.OAuthToken}`
  } catch (error) {
    throw error
  }
}

export const getTwitterAccessToken = async (
  OAuthToken: string,
  OAuthVerifier: string,
  handleResponse: (data: any) => void,
) => {
  try {
    const res = await post(apiRoutes.SOCIAL_SHARE_TWITTER_ACCESS_TOKEN, {
      OAuthToken,
      OAuthVerifier,
    })
    const { data } = await res.json()

    if (!!data.OAuthToken) {
      await verifyTwitterToken(data.OAuthToken, data.OAuthTokenSecret, handleResponse)
    } else {
      console.error(data)
      handleResponse({ ...data, error: true })
    }
  } catch (error) {
    throw error
  }
}

const verifyTwitterToken = async (
  AccessToken: string,
  AccessTokenSecret: string,
  handleResponse: (data: any) => void,
) => {
  try {
    const res = await post(apiRoutes.SOCIAL_SHARE_TWITTER_POST, {
      AccessToken,
      AccessTokenSecret,
    })
    const { data } = await res.json()

    if (!!data.id) {
      handleResponse({ ...data, success: true })
    } else {
      console.error(data)
      handleResponse({ ...data, error: true })
    }
  } catch (error) {
    throw error
  }
}

export const postToFacebook = async (handleResponse: (data: any) => void) => {
  try {
    const res = await post(apiRoutes.SOCIAL_SHARE_FACEBOOK_POST)
    const { data } = await res.json()

    if (res.status === 200) {
      handleResponse({ data, success: true })
    } else {
      console.error(data)
      handleResponse({ ...data, error: true })
    }
  } catch (error) {
    throw error
  }
}
