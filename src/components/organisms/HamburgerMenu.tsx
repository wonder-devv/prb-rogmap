import { slide as Menu } from 'react-burger-menu'
import { styled, Theme } from '../../styles/settings/theme'
import { useLocation } from 'react-router-dom'
import React, { useContext, useState } from 'react'

import { AuthContext } from '../../contexts/AuthContext'
import { Box, Flex, Text } from '../elements'
import { paths } from '../../utils/Routes'
import icons from '../icons'

import Icon from '../atoms/Icon'
import Link from '../atoms/Link'

const { REACT_APP_FAQ_URL } = process.env

const MenuText = styled(Text)`
  font-size: ${Theme.fontSizes[1]};
  font-family: ${Theme.fonts.secondary};
  color: #4b4b4b;
`

const MenuItemContainer = styled(Flex)`
  position: relative;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 210px;
  margin-left: auto;
  margin-right: auto;
`

const IndicatorContainer = styled(Box)`
  position: absolute;
  top: 3px;
  left: 40px;
`

const HamburgerIconLine = styled.span`
  position: absolute;
  height: 2px;
  width: 16px;
  left: 0;
  right: 0;
  opacity: 1;
  background: rgb(100, 99, 99);
`

const styles = {
  bmBurgerButton: {
    position: 'absolute',
    width: '36px',
    height: '30px',
    right: '16px',
    top: '8px',
  },
  bmBurgerBars: {
    background: Theme.colors.fontPrimary,
    height: '2px',
    width: '16px',
  },
  bmBurgerBarsHover: {
    background: '#a90000',
  },
  bmCrossButton: {
    display: 'none',
  },
  bmCross: {
    background: '#bdc3c7',
  },
  bmMenuWrap: {
    position: 'fixed',
    height: '100%',
    right: '0',
    top: '0',
    width: '350px',
  },
  bmMenu: {
    background: ' #FFFFFF',
    borderRadius: '24px 0px 0px 24px',
    boxShadow: '0px 12px 24px rgba(0, 0, 0, 0.1)',
    width: '350px',
    overflow: 'hidden',
  },
  bmMorphShape: {
    fill: '#FFFFFF',
    borderRadius: '24px 0px 0px 24px',
    overflow: 'hidden',
  },
  bmItemList: {
    color: '#b8b7ad',
    padding: '0',
  },
  bmItem: {
    display: 'flex',
  },
  bmOverlay: {
    top: '0',
    right: '0',
    background: 'rgba(230, 230, 230, 0.4)',
    backdropFilter: 'blur(4px)',
  },
}

const HamburgerMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { isAuthenticated, logout, email } = useContext(AuthContext)

  const routes = [
    paths.landing,

    // TODO: REMOVE AFTER BETA
    ...(isAuthenticated ? [paths.dashboard] : []),

    paths.about,
    paths.blogs,
  ]
  return (
    <Menu
      isOpen={isOpen}
      right
      onStateChange={(state) => setIsOpen(state.isOpen)}
      styles={styles}
      customBurgerIcon={
        <span>
          <HamburgerIconLine
            className="bm-burger-bars"
            style={{
              top: 0,
            }}
          ></HamburgerIconLine>
          <HamburgerIconLine
            className="bm-burger-bars"
            style={{
              top: 6,
            }}
          ></HamburgerIconLine>
          <HamburgerIconLine
            className="bm-burger-bars"
            style={{
              top: 12,
            }}
          ></HamburgerIconLine>
        </span>
      }
    >
      <Flex my={4} justifyContent="center">
        <Icon icon={icons['ic_menu_logo']} width={143} height={144} />
      </Flex>
      {routes.map((route) => (
        <Link
          path={route}
          mx="auto"
          mb={4}
          onClickCallback={() => setIsOpen(false)}
          key={route.path}
        >
          <MenuItemContainer>
            {location.pathname === route.path && (
              <IndicatorContainer>
                <Icon icon={icons['ic_menu_indicator']} width={10} height={6} />
              </IndicatorContainer>
            )}
            <MenuText>{route.title}</MenuText>
            <Box>
              <Icon icon={icons['ic_menu_separator']} width={2} height={210} />
            </Box>
          </MenuItemContainer>
        </Link>
      ))}
      <Link
        externalLink={REACT_APP_FAQ_URL}
        mx="auto"
        mb={4}
        onClickCallback={() => setIsOpen(false)}
      >
        <MenuItemContainer>
          <MenuText>FAQ</MenuText>
          <Box>
            <Icon icon={icons['ic_menu_separator']} width={2} height={210} />
          </Box>
        </MenuItemContainer>
      </Link>

      {/* TODO: REMOVE AFTER BETA */}
      <Flex mt={8} justifyContent="center">
        <Link
          path={isAuthenticated ? undefined : paths.signIn}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          onClickCallback={() => setIsOpen(false)}
        >
          <Icon icon={icons['ic_menu_avatar']} width={13} height={11} />
          <MenuText ml={2}>{isAuthenticated ? email : 'Sign In'}</MenuText>
        </Link>
      </Flex>

      {/* TODO: REMOVE AFTER BETA */}
      {isAuthenticated && (
        <Flex mt={4} justifyContent="center">
          <Link
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            onClickCallback={() => {
              setIsOpen(false)
              logout()
            }}
          >
            <Icon icon={icons['ic_signout']} width={12} height={13} />
            <MenuText ml={2}>Sign Out</MenuText>
          </Link>
        </Flex>
      )}
    </Menu>
  )
}

export default HamburgerMenu
