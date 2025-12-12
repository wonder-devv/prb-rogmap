import React from 'react'
import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'

interface IDocVCameraDeniedModalProps {
  open: boolean
  closeModal: () => void
}

const DocVCameraDeniedModal: React.FC<IDocVCameraDeniedModalProps> = ({ open, closeModal }) => {
  const { fonts, fontSizes } = useTheme()

  return (
    <CustomModal open={open} onClose={closeModal} width="280px" height="auto">
      <Flex flexDirection="column" alignItems="center" mt={3}>
        <Icon icon={icons['ic_info']} ignoreWrapper height={57} />
        <Text textAlign="center" fontFamily={fonts.primary} fontSize={fontSizes[1]} mt={2} mb={3}>
          Camera access denied.
        </Text>
        <Text
          textAlign="center"
          fontFamily={fonts.secondary_book}
          fontSize={fontSizes[0]}
          mb={6}
          maxWidth={240}
        >
          You can continue with your application by uploading a photo instead.
        </Text>
      </Flex>
    </CustomModal>
  )
}

export default DocVCameraDeniedModal
