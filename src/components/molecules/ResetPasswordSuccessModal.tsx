import React from 'react'
import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import Button from '../atoms/Button'
import { SetState } from '../../types/aliases'

interface IResetPasswordSuccessModalProps {
  open: boolean
  setOpen: SetState<boolean>
  onClose: () => void
}

const ResetPasswordSuccessModal: React.FC<IResetPasswordSuccessModalProps> = ({
  open,
  setOpen,
  onClose,
}) => {
  const { fonts, fontSizes } = useTheme()

  const closeModal = () => {
    onClose()
    setOpen(false)
  }

  return (
    <CustomModal open={open} onClose={closeModal} width="620px" height="auto">
      <Flex flexDirection="column" alignItems="center" my={6}>
        <Icon icon={icons['ic_check_large']} ignoreWrapper height={57} />
        <Text
          textAlign="center"
          fontFamily={fonts.primary}
          fontSize={fontSizes[1]}
          my={4}
          py={2}
          maxWidth={250}
        >
          Get a new password.
        </Text>

        <Text
          textAlign="center"
          fontFamily={fonts.secondary}
          fontSize={fontSizes[0]}
          mb={4}
          pb={2}
          maxWidth={275}
        >
          We sent a temporary password to your email. Please login with your new password.
        </Text>
        <Button mx="auto" maxWidth={142} maxHeight={42} mt="4px" onClick={closeModal}>
          <Text fontSize={fontSizes[0]}>Ok</Text>
        </Button>
      </Flex>
    </CustomModal>
  )
}

export default ResetPasswordSuccessModal
