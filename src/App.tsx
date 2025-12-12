import { Global } from '@emotion/react'
import React, { useEffect } from 'react'
import { ChakraProvider } from '@chakra-ui/react'
import { AuthProvider } from './contexts/AuthContext'
import { CurrentUserProvider } from './contexts/CurrentUserContext'
import { GlobalStyles } from './styles/global'
import { Routes } from './utils/Routes'
import { Theme } from './styles/settings'
import { parseUrlParameters, storeReferralCode, storeUtmMedium } from './utils/referrals'
import PasswordProtectWrapper from './components/atoms/PasswordProtectWrapper'

const App: React.FC = () => {
  useEffect(() => {
    const { referralCode, utmData } = parseUrlParameters(window.location)
    if (!!referralCode) {
      storeReferralCode(referralCode)
    }
    if (!!utmData) {
      storeUtmMedium(utmData)
    }
  }, [])

  return (
    <PasswordProtectWrapper>
      <ChakraProvider
        theme={{
          ...Theme,
          config: {
            cssVarPrefix: 'ck',
          },
        }}
      >
        <Global styles={GlobalStyles} />
        <CurrentUserProvider>
          <AuthProvider>
            <Routes />
          </AuthProvider>
        </CurrentUserProvider>
      </ChakraProvider>
    </PasswordProtectWrapper>
  )
}

export default App
