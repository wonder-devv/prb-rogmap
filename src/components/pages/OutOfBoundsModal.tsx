import { useTheme } from '../../hooks/useTheme'
import React, { useEffect } from 'react'
import ReactModal from 'react-modal'

import { Box, Text } from '../elements'
import Anchor from '../atoms/Anchor'

const OutOfBoundsModal: React.FC = () => {
  const { colors } = useTheme()

  useEffect(() => {
    document.getElementsByTagName('body')[0].style.overflow = 'hidden'
  }, [])
  return (
    <ReactModal
      style={{
        content: {
          right: 'auto',
          bottom: 'auto',
          overflow: 'auto',
          width: '100%',
          backgroundColor: 'transparent',
          border: 'none',
          inset: 0,
          padding: 0,
          margin: 'auto',
        },
        overlay: {
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          zIndex: 99,
          left: 0,
          right: 0,
          bottom: 0,
          top: 0,
        },
      }}
      isOpen
      shouldCloseOnOverlayClick={true}
      onRequestClose={() => undefined}
    >
      <Box mt={6} mx={[4, 4, 'auto']} maxWidth={['100%', '100%', '600px']}>
        <Text color="white" textAlign="center">
          <h1>Hello There!</h1>
        </Text>
        <Text textAlign="center" color={colors.lightGrey} mt={8}>
          <p>
            Looks like you are visiting us from outside the United States. VITAL is currently only
            available to U.S. residents! If you are within the United States and are still seeing
            this message, please contact our support team via
            <Anchor href="mailto:support@vitalcard.com"> support@vitalcard.com</Anchor>.
          </p>
          <p>Thank you!</p>
        </Text>
      </Box>
    </ReactModal>
  )
}

export default OutOfBoundsModal
