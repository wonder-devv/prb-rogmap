import React from 'react'

import { Flex, Text } from '../elements'
import Icon from '../atoms/Icon'
import icons from '../icons'
import { useTheme } from '../../hooks/useTheme'
import { IFormSection } from '../../types'

interface ApplicationApprovedSecuredSectionProps {
  currentSection: IFormSection
}

const ApplicationApprovedSecuredSection: React.FC<ApplicationApprovedSecuredSectionProps> = ({
  currentSection,
}) => {
  const { fonts, fontSizes } = useTheme()

  return (
    <React.Fragment>
      <Text
        textAlign="center"
        // mb={6}
        fontSize={[fontSizes[5], fontSizes[5], fontSizes[7]]}
        fontFamily={fonts.tertiary}
      >
        {currentSection.title}
      </Text>

      <Flex justifyContent="center" mt={3} mb={2}>
        <Icon icon={icons['ic_star']} width={70} height={70} />
      </Flex>
      <Flex justifyContent="center">
        <Text
          textAlign="center"
          // mb={6}
          maxWidth={600}
          fontSize={[fontSizes[2]]}
          fontFamily={fonts.secondary}
        >
          With a VITAL secured card you get all the rewards opportunities and features of a Vital
          Credit card - Cash back, referral rewards and even credit rewards.
        </Text>
      </Flex>
      <Flex justifyContent="center" mt={4}>
        <Icon icon={icons['ic_v_logo_with_background']} width={71} height={71} />
      </Flex>
      <Flex justifyContent="center" mb={6}>
        <Text
          textAlign="center"
          // mb={6}
          maxWidth={480}
          fontSize={[fontSizes[2]]}
          fontFamily={fonts.secondary}
        >
          We will also support you to boost your credit score and graduate to a VITAL card.
        </Text>
      </Flex>
    </React.Fragment>
  )
}

export default ApplicationApprovedSecuredSection
