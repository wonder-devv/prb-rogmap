import React, { ReactNode } from 'react'

import { useTheme } from '../../hooks/useTheme'

import { Text } from '../elements'

interface IStaticContentHeaderProps {
  children: ReactNode
}

const StaticContentHeader: React.FC<IStaticContentHeaderProps> = ({ children }) => {
  const { colors } = useTheme()
  return (
    <Text color={colors.black} textAlign="center" my={8}>
      <h3>{children}</h3>
    </Text>
  )
}

export default StaticContentHeader
