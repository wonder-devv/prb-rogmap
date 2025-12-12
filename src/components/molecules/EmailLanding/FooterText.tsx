import React from 'react'
import { Text } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'

const FooterText: React.FC = ({ children }) => {
  const { colors, fonts } = useTheme()

  return (
    <Text
      fontFamily={fonts.secondary}
      fontWeight={400}
      color={colors.navigation}
      fontSize="10px"
      lineHeight="12px"
      textAlign="center"
    >
      {children}
    </Text>
  )
}

export default FooterText
