import React from 'react'
import { useTheme } from '../../hooks/useTheme'

import { Flex, Text } from '../elements'
const ApplicationRequestInfoSection: React.FC = () => {
  const { colors, fonts, fontSizes } = useTheme()
  const paragraphTextBlock = (text: string) => (
    <Text
      flex={1}
      mb={4}
      width="100%"
      color={colors.black}
      fontFamily={fonts.secondary}
      fontSize={fontSizes[2]}
      lineHeight={['24px', '36px']}
    >
      {text}
    </Text>
  )
  return (
    <Flex flexDirection="column" justifyContent="center" alignItems="center">
      <Flex flexDirection="column" mb={6} justifyContent="center" width="100%" maxWidth={505}>
        {paragraphTextBlock(
          'If you have a credit score, we look at it. If you don’t, we need more information to make a decision. In which case we ask you to link your bank account(s) so we can determine your VITAL Cash Score.',
        )}
        {paragraphTextBlock(
          'Your VITAL Cash Score is based on factors like the bills you pay and the money you make. We generate this score after linking your bank account in our application flow.',
        )}
      </Flex>
    </Flex>
  )
}

export default ApplicationRequestInfoSection
