import { encryptStorage } from '../utils/storage'
import { Maybe, SetState, SetStateU } from '../types/aliases'
import { paths } from '../utils/Routes'
import { useHistory } from 'react-router-dom'
import * as apiRoutes from '../constants/routeConst'
import * as errors from '../constants/errorMessages'
import React, { ReactNode, useContext, useState } from 'react'

import storage from '../constants/localStorage'
import { BETA_APPLICANT } from '../constants/betaAccess'

import { CurrentUserContext } from './CurrentUserContext'

const {
  REACT_APP_API_URL,
  REACT_APP_APPLICATION_LOGIN_USERNAME,
  REACT_APP_APPLICATION_LOGIN_PASSWORD,
} = process.env

export const userOtpFromStorage = () => encryptStorage.getItem(storage.USER_OTP) || ''

export const userAccessTokenFromStorage = () =>
  encryptStorage.getItem(storage.USER_ACCESS_TOKEN) || ''

export const userAccessTokenExpirationFromStorage = () =>
  encryptStorage.getItem(storage.USER_ACCESS_TOKEN_EXPIRATION) || ''

export const appAccessTokenFromStorage = () =>
  encryptStorage.getItem(storage.APPLICATION_ACCESS_TOKEN) || ''

export const appAccessTokenExpirationFromStorage = () =>
  encryptStorage.getItem(storage.APPLICATION_ACCESS_TOKEN_EXPIRATION) || ''

interface ILoginUserProps {
  email: String
  password: String
}

interface IAuthProviderProps {
  children: ReactNode
}

interface IAuthState {
  authContextLoading: boolean
  appAuthError: boolean
  isAuthenticated: boolean
  userAccessToken: string
  userAccessTokenExpiration: Maybe<Date>
  email: Maybe<string>
  appAccessToken: string

  getApplicationToken: (
    abortController?: AbortController,
    setAbortController?: SetStateU<AbortController>,
  ) => Promise<String>
  setAuthContextLoading: SetState<boolean>
  setAppAuthError: SetState<boolean>
  setUserAccessToken: SetState<string>
  setUserAccessTokenExpiration: SetState<Maybe<Date>>
  setAppAccessToken: SetState<string>
  setEmail: SetState<Maybe<string>>
  logout: () => void
  loginUser: (props: ILoginUserProps) => Promise<Record<string, string | number | boolean>>
}

const defaultAuthState: IAuthState = {
  authContextLoading: false,
  appAuthError: false,
  userAccessToken: '',
  appAccessToken: '',
  userAccessTokenExpiration: null,
  email: null,
  isAuthenticated: false,

  getApplicationToken: (): Promise<String> => Promise.resolve(''),
  setAuthContextLoading: (): void => {},
  setAppAuthError: (): void => {},
  setUserAccessToken: (): void => {},
  setUserAccessTokenExpiration: (): void => {},
  setAppAccessToken: (): void => {},
  setEmail: (): void => {},
  logout: (): void => {},
  loginUser: (): Promise<Record<string, string | number | boolean>> => Promise.resolve({}),
}

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const history = useHistory()
  const { setVitalStats, setLeaderBoard, setReferredUsers, setAnalytics } =
    useContext(CurrentUserContext)
  const [appAuthError, setAppAuthError] = useState(false)
  const [authContextLoading, setAuthContextLoading] = useState(false)
  const [userAccessToken, setUserAccessToken] = useState(userAccessTokenFromStorage())
  const [appAccessToken, setAppAccessToken] = useState(appAccessTokenFromStorage())
  const [userAccessTokenExpiration, setUserAccessTokenExpiration] = useState<Maybe<Date>>(
    new Date(userAccessTokenExpirationFromStorage().replace(/-/g, '/')),
  )
  const [email, setEmail] = useState<Maybe<string>>(null)
  const isAuthenticated =
    !!userAccessToken && userAccessTokenExpiration != null && userAccessTokenExpiration > new Date()

  const logout = () => {
    localStorage.clear()
    setUserAccessToken('')
    setUserAccessTokenExpiration(null)
    setVitalStats(null)
    setLeaderBoard(null)
    setReferredUsers(null)
    setAnalytics(null)
    history?.push(paths.signIn.path)
  }

  const getApplicationToken = async (
    abortController?: AbortController,
    setAbortController?: SetStateU<AbortController>,
  ) => {
    setAppAuthError(false)

    //Used to cancel requests when multiple are sent at once to reduce strain on the api
    if (!!abortController) abortController.abort()
    const newController = new AbortController()
    const { signal } = abortController ?? {}
    setAbortController?.(newController)

    try {
      const response = await fetch(`${REACT_APP_API_URL}${apiRoutes.LOGIN_APPLICATION_PATH}`, {
        body: JSON.stringify({
          UserName: REACT_APP_APPLICATION_LOGIN_USERNAME,
          Password: REACT_APP_APPLICATION_LOGIN_PASSWORD,
        }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal,
      })

      const responseJSON = await response.json()
      if (
        response.status === 200 &&
        responseJSON.data?.Authentication?.IsAuthenticated === 1 &&
        responseJSON.data?.Authentication?.AccessToken !== null
      ) {
        setAppAccessToken(responseJSON.data.Authentication.AccessToken)
        encryptStorage.setItem(
          storage.APPLICATION_ACCESS_TOKEN,
          responseJSON.data.Authentication.AccessToken,
        )
        encryptStorage.setItem(
          storage.APPLICATION_ACCESS_TOKEN_EXPIRATION,
          responseJSON.data.Authentication.TimerExpire,
        )
        return responseJSON.data.Authentication.AccessToken
      } else {
        setAppAuthError(true)
        throw new Error(errors.SERVICE_ERROR)
      }
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') throw e
      setAppAuthError(true)
      throw new Error(errors.SERVICE_ERROR)
    }
  }

  const loginUser = async ({ email, password }: ILoginUserProps) => {
    setAuthContextLoading(true)
    try {
      const accessToken = await getApplicationToken()
      const response = await fetch(`${REACT_APP_API_URL}${apiRoutes.LOGIN_USER_PATH}`, {
        body: JSON.stringify({
          UserName: email,
          Password: password,
        }),
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `bearer ${accessToken}`,
        },
      })

      const responseJSON = await response.json()
      setAuthContextLoading(false)

      if (
        response.status === 200 &&
        responseJSON.data?.Authentication?.IsAuthenticated === 1 &&
        responseJSON.data?.Authentication?.AccessToken !== null
      ) {
        const vitalStats = responseJSON.data?.Member?.Stats
        const user = responseJSON.data?.Member?.User
        const settings = responseJSON.data?.Member?.Settings

        if (user?.AlphaBeta !== BETA_APPLICANT) {
          throw Error(errors.BETA_USER)
        } else {
          setUserAccessToken(responseJSON.data.Authentication.AccessToken)

          setUserAccessTokenExpiration(
            new Date(responseJSON.data.Authentication.TimerExpire.replace(/-/g, '/')),
          )

          setEmail(responseJSON.data?.Member?.User?.Email)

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
          encryptStorage.setItem(
            storage.USER_ACCESS_TOKEN,
            responseJSON.data.Authentication.AccessToken,
          )
          encryptStorage.setItem(
            storage.USER_ACCESS_TOKEN_EXPIRATION,
            responseJSON.data.Authentication.TimerExpire,
          )

          if (user.IsNew || user.IsPasswordReset) {
            encryptStorage.setItem(storage.USER_OTP, password)
          }

          return user
        }
      } else if ([401, 403, 404].includes(response.status)) {
        throw Error(errors.INVALID_CREDENTIALS)
      } else if (response.status === 419) {
        throw Error(errors.PASSWORD_EXPIRED)
      } else {
        setAppAuthError(true)
        throw Error(errors.SERVICE_ERROR)
      }
    } catch (error) {
      setAuthContextLoading(false)
      setAppAuthError(true)
      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        authContextLoading,
        appAuthError,
        isAuthenticated,
        userAccessToken,
        userAccessTokenExpiration,
        appAccessToken,
        email,
        getApplicationToken,
        setAuthContextLoading,
        setAppAuthError,
        setUserAccessToken,
        setUserAccessTokenExpiration,
        setAppAccessToken,
        setEmail,
        logout,
        loginUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const AuthContext = React.createContext<IAuthState>(defaultAuthState)
