import React from 'react'
import { Text } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'

const SmallText: React.FC<{ color?: string; fontSize?: string[] | string }> = ({
  children,
  color,
  fontSize,
}) => {
  const { fonts } = useTheme()
  return (
    <Text color={color} fontFamily={fonts.secondary} fontWeight={400} fontSize={fontSize}>
      {children}
    </Text>
  )
}

export default SmallText
