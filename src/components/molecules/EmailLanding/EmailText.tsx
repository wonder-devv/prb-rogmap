import React from 'react'
import { useTheme } from '../../../hooks/useTheme'
import { Flex, Text } from '../../elements'

interface IEmailText {
  fontSize?: string | Array<string>
  width?: string | Array<string>
  lineHeight?: string | Array<string>
}

const EmailText: React.FC<IEmailText> = ({
  children,
  fontSize = '16px',
  width = '80%',
  lineHeight = '24px',
}) => {
  const { fonts, colors } = useTheme()

  return (
    <Flex mt={3} textAlign="center" justifyContent="center" width={width}>
      <Text
        fontWeight={400}
        fontSize={fontSize}
        lineHeight={lineHeight}
        color={colors.header}
        fontFamily={fonts.emailLanding}
      >
        {children}
      </Text>
    </Flex>
  )
}

export default EmailText
