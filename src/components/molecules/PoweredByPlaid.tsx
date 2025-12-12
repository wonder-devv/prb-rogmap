import React from 'react'
import { Text, Flex, Image } from '../elements'
import { useTheme } from '../../hooks/useTheme'
import { PlaidLogo } from '../../images'

const PoweredByPlaid: React.FC = () => {
  const { fonts, fontSizes } = useTheme()
  return (
    <>
      <Flex justifyContent="center" alignItems="center" maxWidth={285} mt={6} mx="auto">
        <Image src={PlaidLogo} width="24px" height="24px" />
        <Text
          textAlign="center"
          fontFamily={fonts.secondary}
          fontSize={[fontSizes[2]]}
          fontWeight={500}
          ml="4px"
        >
          Powered by Plaid
        </Text>
      </Flex>
      <Text textAlign="center" fontFamily={fonts.secondary} maxWidth={285} mt={1} mx="auto">
        VITAL uses Plaid for end-to-end data encryption to keep your information safe. We will never
        have access to your credentials
      </Text>
    </>
  )
}

export default PoweredByPlaid
