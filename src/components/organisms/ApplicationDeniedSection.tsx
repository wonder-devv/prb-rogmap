import React from 'react'

import { Flex } from '../elements'
import Icon from '../atoms/Icon'
import icons from '../icons'
import ApplicationFooterLinks from './ApplicationFooterLinks'
import { useTheme } from '../../hooks/useTheme'
import SubText from '../atoms/SubText'

const ApplicationDeniedSection: React.FC = () => {
  const { fontSizes } = useTheme()

  return (
    <React.Fragment>
      <Flex justifyContent="center" mt={3} mb={6}>
        <Icon icon={icons['ic_card_onboarding']} width={71} height={71} />
      </Flex>
      <SubText fontSize={[fontSizes[2]]}>We'll be here when you're ready to try again.</SubText>
      <ApplicationFooterLinks />
    </React.Fragment>
  )
}

export default ApplicationDeniedSection
