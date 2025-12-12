import React, { ReactNode, useContext } from 'react'
import { useLocation } from 'react-router-dom'

import { paths } from '../../utils/Routes'
import icons from '../icons'
import { MediaQueries as Mq } from '../../styles/settings/theme'

import { Box, Flex } from '../elements'
import Icon from '../atoms/Icon'
import Link from '../atoms/Link'
import HamburgerMenu from '../organisms/HamburgerMenu'
import { ApplicationContext } from '../../contexts/ApplicationContext'

interface ILogoHeaderProps {
  children?: ReactNode
}

const LogoHeader: React.FC<ILogoHeaderProps> = ({ children }) => {
  const location = useLocation()
  const { showBackButton, handleBackButtonClick } = useContext(ApplicationContext)

  return (
    <Flex
      mx={[0, 0, 0, 0, 6]}
      my={[3, 3, 3, 4]}
      justifyContent={['center', 'center', 'center', 'center', 'space-between']}
      alignItems="center"
      sx={{ position: 'relative' }}
    >
      {showBackButton ? (
        <Box
          sx={{
            position: 'absolute',
            cursor: 'pointer',
            left: '32px',
            [Mq.md]: {
              left: 0,
              top: 73,
            },
          }}
          onClick={() => handleBackButtonClick()}
        >
          <Icon icon={icons['ic_arrow_back_blue']} ignoreWrapper />
        </Box>
      ) : null}
      <Link path={paths.landing}>
        {paths.landing.path !== location.pathname && (
          <Icon icon={icons['ic_logo']} height={130} width={31} />
        )}
      </Link>
      <Box
        sx={{
          [Mq.md]: {
            display: 'none',
          },
        }}
      >
        <HamburgerMenu />
      </Box>
      <Box
        sx={{
          display: 'none',
          [Mq.md]: {
            display: 'block',
          },
        }}
      >
        {children}
      </Box>
    </Flex>
  )
}

export default LogoHeader
