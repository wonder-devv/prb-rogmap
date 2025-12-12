import React, { useState } from 'react'

import { estimateVitalScore, estimateMonthlyEarnings } from '../../utils/calculator'
import { styled } from '../../styles/settings/theme'
import { useTheme } from '../../hooks/useTheme'

import { Box, Flex, Text } from '../elements'
import CalculatorControlBlock from '../molecules/CalculatorControlBlock'
import CalculatorStatBlock from '../molecules/CalculatorStatBlock'
import ApplyNowCTA from '../atoms/ApplyNowCTA'

const Container = styled(Flex)`
  border-radius: 8px;
  position: relative;
`

const ControlsContainer = styled(Flex)`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: calc(100% - 40px);
  box-shadow: 0 1px 20px 0px rgb(0 0 0 / 10%);
`

const EarningsCalculator: React.FC = () => {
  const { colors, fontSizes, fonts } = useTheme()
  const [directReferrals, setDirectReferrals] = useState(10)

  const averageReferrals = 4

  const handleIncrement = () => setDirectReferrals(directReferrals + 1)

  const handleDecrement = () => directReferrals > 0 && setDirectReferrals(directReferrals - 1)

  return (
    <>
      <Box mt={[2, 2, 8]} mx="auto" maxWidth={['100%', '650px']}>
        <Container
          width="100%"
          backgroundColor={colors.lightGrey}
          justifyContent="center"
          flexDirection="column"
          height="320px"
          px={4}
          pb={4}
          className="md:h-310"
        >
          <Text
            textAlign="center"
            mt={4}
            color={colors.black}
            fontSize={fontSizes[3]}
            fontFamily={fonts.secondary}
          >
            See how much
          </Text>
          <Flex justifyContent="center">
            <CalculatorControlBlock
              label="Total direct signups"
              onLeftClick={handleDecrement}
              onRightClick={handleIncrement}
              value={directReferrals}
              tooltipMessage="The number of people that have directly signed up using your unique link."
            />
          </Flex>
          <ControlsContainer backgroundColor="white" width={['100%', '100%', '90%', '80%']}>
            <CalculatorStatBlock
              border
              amount={estimateVitalScore(directReferrals, averageReferrals)}
              label="Your VITAL Score"
              tooltipMessage="Direct signups are worth 4 referral points. Second tier signups are worth 2 referral points. Third tier signups are worth 1 referral point."
            />
            <CalculatorStatBlock
              amount={estimateMonthlyEarnings(directReferrals, averageReferrals)}
              label="Every month you get"
              isMonetaryValue
              tooltipMessage="Your potential referral rewards based on your VITAL Score."
            />
          </ControlsContainer>
        </Container>
        <Text
          textAlign="center"
          mt={16}
          pt={0}
          px={[2, 2, 2, 0]}
          width={['100%', '100%', '100%', '80%']}
          mx="auto"
        >
          <small>
            This calculator assumes your friends refer at least 4 people. Example is based on
            100,000 total VITAL users with an average monthly spend of $1,500.
          </small>
        </Text>
      </Box>
      <ApplyNowCTA position="center" />
    </>
  )
}

export default EarningsCalculator
