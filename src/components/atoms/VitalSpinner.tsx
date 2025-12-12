import React from 'react'
import Icon from '../atoms/Icon'
import icons from '../icons'
import { Backdrop } from '@material-ui/core'
import { Text } from '../elements'
import { useTheme } from '../../hooks/useTheme'

interface VitalSpinnerProps {
  show: boolean
  ease?: boolean
}

const VitalSpinner: React.FC<VitalSpinnerProps> = ({ show, ease }) => {
  const { fonts } = useTheme()

  return (
    <Backdrop
      open={show}
      style={{
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(255,255,255,0.5)',
        zIndex: 3000,
        flexDirection: 'column',
      }}
    >
      <Icon icon={icons[`ic_vital_spinner${!!ease ? '_ease' : ''}`]} ignoreWrapper />
      <Text fontFamily={fonts.tertiary} style={{ userSelect: 'none' }}>
        Thanks for your patience...
      </Text>
    </Backdrop>
  )
}

export default VitalSpinner
