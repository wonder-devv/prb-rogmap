import React, { ReactNode, useContext, useEffect } from 'react'
import { getCookieConsentValue } from 'react-cookie-consent'
import { useLocation } from 'react-router-dom'
import { initGA, destroyGA } from '../../utils/ga-utils'

import { paths } from '../../utils/Routes'
import { MediaQueries as Mq } from '../../styles/settings/theme'
import Footer from '../organisms/Footer'
import HeaderLink from '../atoms/HeaderLink'
import LogoHeader from '../molecules/LogoHeader'
import { Box, Flex } from '../elements'
import { AuthContext } from '../../contexts/AuthContext'
import { useTheme } from '../../hooks/useTheme'
import CookieConsentPopUp from '../organisms/CookieConsentPopUp'

const { REACT_APP_FAQ_URL } = process.env

interface IWithHeaderAndFooterProps {
  children: ReactNode
  hideLinks?: boolean
}

const WithHeaderAndFooter: React.FC<IWithHeaderAndFooterProps> = ({ children, hideLinks }) => {
  const location = useLocation()
  const { isAuthenticated, logout } = useContext(AuthContext)
  const { colors } = useTheme()

  const handleAcceptCookie = () => {
    initGA()
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    if (getCookieConsentValue()) {
      handleAcceptCookie()
    } else {
      destroyGA()
    }
  }, [])

  const activeLink = (link: any) => {
    return location.pathname === link.path
  }

  const isBlogPage = () => {
    return location.pathname.includes('/blogs')
  }

  return (
    <Flex
      flexDirection="column"
      minHeight="100vh"
      justifyContent="space-between"
      alignItems="center"
    >
      <CookieConsentPopUp handleAcceptCookie={handleAcceptCookie} />
      <Flex
        flexDirection="column"
        width="100%"
        maxWidth={location.pathname === paths.landing.path ? '100%' : 1440}
        flex={1}
      >
        <LogoHeader>
          <Box
            sx={{
              display: 'none',
              [Mq.sm]: {
                display: hideLinks ? 'none' : 'block',
              },
            }}
          >
            {/* // TODO: REMOVE AFTER BETA */}
            {isAuthenticated ? (
              location.pathname === paths.dashboard.path ||
              location.pathname === paths.setPassword.path ? (
                <HeaderLink
                  onClickCallback={logout}
                  label="Logout"
                  mr={4}
                  color={colors.linkBlue}
                  id="logout-button"
                />
              ) : (
                <HeaderLink
                  path={paths.dashboard}
                  label="My Dashboard"
                  mr={4}
                  color={activeLink(paths.dashboard) ? colors.linkBlue : colors.black}
                />
              )
            ) : (
              <HeaderLink
                path={paths.signIn}
                label="Sign In"
                mr={4}
                color={activeLink(paths.signIn) ? colors.linkBlue : colors.black}
              />
            )}
            <HeaderLink
              path={paths.blogs}
              label="Blog"
              mr={4}
              color={isBlogPage() ? colors.linkBlue : colors.black}
            />

            <HeaderLink
              path={paths.about}
              label="About"
              mr={4}
              color={activeLink(paths.about) ? colors.linkBlue : colors.black}
            />
            <HeaderLink externalLink={REACT_APP_FAQ_URL} label="FAQ" />
          </Box>
        </LogoHeader>
        {children}
      </Flex>
      <Footer />
    </Flex>
  )
}

export default WithHeaderAndFooter
