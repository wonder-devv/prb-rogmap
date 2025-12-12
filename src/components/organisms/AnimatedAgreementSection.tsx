import React from 'react'
import { Flex } from '../elements'
import TextCTA from '../atoms/TextCTA'
import AnimatedSubSection from './AnimatedSubSection'
import InformationAndTermsScrollBox from './InformationAndTermsScrollBox'
import { SetState } from '../../types/aliases'

interface IAnimatedCheckMarkProps {
  open: boolean
  showAgreement: boolean
  setShowAgreement: SetState<boolean>
}

const AnimatedCheckMark: React.FC<IAnimatedCheckMarkProps> = ({
  open,
  showAgreement,
  setShowAgreement,
}) => {
  return (
    <AnimatedSubSection open={open} text="FCRA" textProps={{ mb: '4px' }}>
      <Flex
        key="agreement_section"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
      >
        <TextCTA onClick={() => setShowAgreement(true)}>Agreement</TextCTA>
        <InformationAndTermsScrollBox visible={showAgreement} />
      </Flex>
    </AnimatedSubSection>
  )
}

export default AnimatedCheckMark
