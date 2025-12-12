import React from 'react'
import { Flex, Image, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import Link from '../atoms/Link'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import { AppStoreLogo, GooglePlayLogo } from '../../images'
import { styled } from '../../styles/settings'

interface IBetaUserLoginModalProps {
  open: boolean
  handleClose?: () => void
}

const SocialIcons = styled(Flex)`
  justify-content: flex-start;
  align-items: center;

  img {
    margin-right: 12px;
  }
`

const BetaUserLoginModal: React.FC<IBetaUserLoginModalProps> = ({ open, handleClose }) => {
  const { fonts, fontSizes } = useTheme()

  return (
    <CustomModal open={open} onClose={handleClose} width="620px" height="auto">
      <Flex flexDirection="column" alignItems="center" my={6}>
        <Icon icon={icons['ic_warning']} ignoreWrapper height={57} />
        <Text textAlign="center" fontFamily={fonts.primary} fontSize={fontSizes[1]} mt={2} pt={1}>
          Please login via app.
        </Text>

        <Text
          textAlign="center"
          fontFamily={fonts.secondary}
          fontSize={fontSizes[0]}
          my={2}
          py={1}
          maxWidth={175}
        >
          As a beta user, please access all your VITAL data from your app.
        </Text>
        <Text textAlign="center" fontFamily={fonts.primary} fontSize={fontSizes[1]} mb={2} pb={1}>
          Download VITAL app.
        </Text>
        <Flex alignItems="center" justifyContent="center">
          {/* The spacing on these needs work */}
          <SocialIcons>
            <Link externalLink={process.env.REACT_APP_MOBILE_APP_STORE_LINK}>
              <Image src={AppStoreLogo} width="58px" height="58px" />
            </Link>

            <Link externalLink={process.env.REACT_APP_MOBILE_PLAY_STORE_LINK}>
              <Image src={GooglePlayLogo} width="68px" height="81px" />
            </Link>
          </SocialIcons>
        </Flex>
      </Flex>
    </CustomModal>
  )
}

export default BetaUserLoginModal
