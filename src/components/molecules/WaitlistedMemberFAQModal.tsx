import React from 'react'

import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'

interface IWaitlistedMemberFAQModalProps {
  open: boolean
  handleClose?: () => void
}

const WaitlistedMemberFAQModal: React.FC<IWaitlistedMemberFAQModalProps> = ({
  open,
  handleClose,
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <CustomModal open={open} height="min-content" onClose={handleClose}>
      <Flex flexDirection="column" alignItems="center" justifyContent="start" py={3} px={[4, 12]}>
        <Icon icon={icons['ic_application']} ignoreWrapper />
        <Text textAlign="center" fontFamily={fonts.primary} fontSize={fontSizes[1]} my={2}>
          We are in beta but you can still apply and start referring.
        </Text>
        <Text
          textAlign="center"
          color={colors.header}
          fontFamily={fonts.secondary}
          fontSize={fontSizes[0]}
          mb={1}
        >
          You will get your card and access to the app after beta. If you were previously on the
          waitlist, please apply to get login credentials. If you are a beta user, please use the
          app instead of the website.
        </Text>
      </Flex>
    </CustomModal>
  )
}

export default WaitlistedMemberFAQModal
