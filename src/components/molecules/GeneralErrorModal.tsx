import React from 'react'
import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import Button from '../atoms/Button'
import { Maybe, SetState } from '../../types/aliases'
import { useTimer } from '../../hooks/useTimer'

export interface ErrorModalRetry {
  open: boolean
  func: Maybe<() => void>
  onCancel?: Maybe<() => void>
}

interface IGeneralErrorModalProps {
  open: boolean
  setOpen: SetState<boolean>
  retryData?: ErrorModalRetry
}

const GeneralErrorModal: React.FC<IGeneralErrorModalProps> = ({ open, setOpen, retryData }) => {
  const { fonts, fontSizes } = useTheme()
  const hasRetryFunction = typeof retryData?.func === 'function'
  const { count: retryTimer, stopTimer } = useTimer(
    hasRetryFunction ? 10 : 0,
    open && hasRetryFunction,
  )

  const closeModal = (retry?: boolean) => {
    if (!!retry) {
      hasRetryFunction && retryData?.func?.()
    } else if (!!retryData?.onCancel) {
      retryData?.onCancel?.()
    }
    stopTimer()
    setOpen(false)
  }
  const isButtonDisabled = hasRetryFunction && retryTimer > 0
  return (
    <CustomModal open={open} onClose={closeModal} width="620px" height="auto">
      <Flex flexDirection="column" alignItems="center" mt={6} mb={16}>
        <Icon icon={icons['ic_warning']} ignoreWrapper height={58} />
        <Text
          textAlign="center"
          fontFamily={fonts.primary}
          fontSize={fontSizes[1]}
          mt={4}
          mb={3}
          maxWidth={375}
        >
          Oops... something went wrong.
        </Text>
        <Text
          textAlign="center"
          fontFamily={fonts.secondary_book}
          fontSize={fontSizes[0]}
          mb={5}
          maxWidth={175}
        >
          We were unable to complete your task.
        </Text>
        <Button
          mx="auto"
          maxHeight={42}
          mb={2}
          maxWidth={200}
          disabled={isButtonDisabled}
          onClick={isButtonDisabled ? () => {} : () => closeModal(true)}
        >
          <Text fontSize={fontSizes[0]}>
            Try again
            {hasRetryFunction && retryTimer > 0
              ? ` in ${retryTimer} ${retryTimer === 1 ? 'second' : 'seconds'}`
              : ''}
          </Text>
        </Button>
      </Flex>
    </CustomModal>
  )
}

export default GeneralErrorModal
