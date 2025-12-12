import React from 'react'
import { Text, Flex } from '../elements'
import { useTheme } from '../../hooks/useTheme'
import Icon from '../atoms/Icon'
import icons from '../icons'

const SecuredCardInfo: React.FC = () => {
  const { fonts, fontSizes } = useTheme()
  return (
    <>
      <Flex justifyContent="center" mt={8}>
        <Flex mt="4px">
          <Icon icon={icons['ic_card_onboarding_blue']} width={27} height={29} />
        </Flex>
        <Text fontFamily={fonts.secondary} maxWidth={355} fontSize={[fontSizes[1]]} ml={1}>
          A Secured credit card is a type of credit card that is backed by a cash deposit from the
          cardholder.
        </Text>
      </Flex>
      <Text
        textAlign="center"
        fontFamily={fonts.secondary}
        fontSize={[fontSizes[1]]}
        mt={4}
        mb={8}
        mx="auto"
      >
        Secured cardmember agreement{' '}
        <Icon icon={icons['ic_chevron_right_grey']} width={10} height={6} />
      </Text>
    </>
  )
}

export default SecuredCardInfo
