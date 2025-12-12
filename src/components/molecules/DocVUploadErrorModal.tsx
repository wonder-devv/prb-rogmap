import React from 'react'
import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import Button from '../atoms/Button'
import { SetState } from '../../types/aliases'

interface IDocVUploadErrorModalProps {
  open: boolean
  setOpen: SetState<boolean>
}

const DocVUploadErrorModal: React.FC<IDocVUploadErrorModalProps> = ({ open, setOpen }) => {
  const { fonts, fontSizes } = useTheme()

  const closeModal = () => {
    setOpen(false)
  }

  return (
    <CustomModal open={open} onClose={closeModal} width="620px" height="auto">
      <Flex flexDirection="column" alignItems="center" mt={6}>
        <Icon icon={icons['ic_warning']} ignoreWrapper height={58} />
        <Text
          textAlign="center"
          fontFamily={fonts.primary}
          fontSize={fontSizes[1]}
          my={4}
          maxWidth={375}
        >
          We could not process your file.
        </Text>
        <Text
          textAlign="center"
          fontFamily={fonts.secondary_book}
          fontSize={fontSizes[0]}
          mb={4}
          maxWidth={180}
        >
          Please make sure to only upload JPEG files under 2MB
        </Text>
        <Button mx="auto" maxHeight={42} mb={4} maxWidth={143} onClick={closeModal}>
          <Text fontSize={fontSizes[0]}>Try again</Text>
        </Button>
      </Flex>
    </CustomModal>
  )
}

export default DocVUploadErrorModal
