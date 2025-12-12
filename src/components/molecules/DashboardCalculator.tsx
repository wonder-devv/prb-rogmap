import { Motion, spring } from 'react-motion'
import React, { useContext, useEffect, useState } from 'react'

import { Box, Flex, Text } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { formatMoney, formatNumber } from '../../utils/formatting'
import { useTheme } from '../../hooks/useTheme'

import CalculatorControlBlock from './CalculatorControlBlock'
import Tooltip from '../atoms/ToolTip'
import { poolFactor, socialPool, vitalScoreTotal } from '../../constants/calculator'

// TODO: REMOVE AFTER BETA

const DashboardCalculator: React.FC = () => {
  const { vitalStats, calculatorVariables } = useContext(CurrentUserContext)
  const { colors } = useTheme()
  const [directReferrals, setDirectReferrals] = useState(0)
  const [indirectReferrals, setIndirectReferrals] = useState(4)

  useEffect(() => {
    setDirectReferrals(vitalStats?.numberOfSignups ?? 10)
  }, [vitalStats])

  const calculatePotentialVitalScore = () =>
    directReferrals * 4 +
    directReferrals * indirectReferrals * 2 +
    directReferrals * indirectReferrals * indirectReferrals * 1

  const calculatePotentialTotalNetwork = () =>
    directReferrals +
    directReferrals * indirectReferrals +
    directReferrals * indirectReferrals * indirectReferrals

  const calculatePotentialMonthlyRewards = () =>
    (calculatePotentialVitalScore() / (calculatorVariables?.vitalScoreTotal ?? vitalScoreTotal)) *
    (1 - (calculatorVariables?.factor ?? poolFactor)) *
    (calculatorVariables?.socialPool ?? socialPool)

  const incrementDirectReferrals = () => setDirectReferrals(directReferrals + 1)
  const decrementDirectReferrals = () =>
    directReferrals > 0 && setDirectReferrals(directReferrals - 1)

  const incrementIndirectReferrals = () => setIndirectReferrals(indirectReferrals + 1)
  const decrementIndirectReferrals = () =>
    indirectReferrals > 0 && setIndirectReferrals(indirectReferrals - 1)

  return (
    <Box>
      <Box
        backgroundColor="#2F333B"
        height={[
          'max-content',
          'max-content',
          'max-content',
          'max-content',
          'max-content',
          '340px',
        ]}
        width="100%"
        overflow="hidden"
      >
        <Flex
          flexDirection={['column', 'column', 'column', 'column', 'column', 'row']}
          mx="auto"
          justifyContent="center"
          py={[6, 6, 6, 6, 8]}
        >
          <Flex flexDirection="column" alignItems="center" mb={[6, 6, 6, 6, 6, 0]}>
            <Flex>
              <Text color="white" fontSize="20px">
                Potential total network
              </Text>
              <Box ml={1}>
                <Tooltip
                  label="your rank calculator"
                  message="The total number of people that have signed up under you, three tiers out. This includes people you sign up to VITAL, the people they sign up and even the people those people sign up too."
                />
              </Box>
            </Flex>
            <Motion
              defaultStyle={{ count: 0 }}
              style={{
                count: spring(calculatePotentialTotalNetwork(), {
                  stiffness: 100,
                  damping: 20,
                }),
              }}
            >
              {(value) => (
                <Text color="white" fontSize="40px">
                  {formatNumber(value.count)}
                </Text>
              )}
            </Motion>
          </Flex>
          <Flex flexDirection="column" alignItems="center" mb={[6, 6, 6, 6, 6, 0]}>
            <Flex mx={[0, 0, 0, 18]}>
              <Text color="white" fontSize="20px">
                Potential referral score
              </Text>
              <Box ml={1}>
                <Tooltip
                  label="total network calculator"
                  message="Direct signups are worth 4 referral points. Second tier signups are worth 2 referral points. Third tier signups are worth 1 referral point."
                />
              </Box>
            </Flex>
            <Motion
              defaultStyle={{ count: 0 }}
              style={{
                count: spring(calculatePotentialVitalScore(), {
                  stiffness: 100,
                  damping: 20,
                }),
              }}
            >
              {(value) => (
                <Text color="white" fontSize="40px">
                  {formatNumber(value.count)}
                </Text>
              )}
            </Motion>
          </Flex>
          <Flex flexDirection="column" alignItems="center">
            <Flex>
              <Text color="white" fontSize="20px">
                Monthly referral rewards
              </Text>
              <Box ml={1}>
                <Tooltip
                  label="VITAL Score calculator"
                  message="Your potential referral rewards based on your VITAL Score."
                />
              </Box>
            </Flex>
            <Motion
              defaultStyle={{ count: 0 }}
              style={{
                count: spring(calculatePotentialMonthlyRewards(), {
                  stiffness: 100,
                  damping: 20,
                }),
              }}
            >
              {(value) => (
                <Text color={colors.babyBlue} fontSize="40px">
                  {formatMoney(value.count)}
                </Text>
              )}
            </Motion>
          </Flex>
        </Flex>
      </Box>
      <Flex
        width="100%"
        maxWidth={['100%', '100%', '100%', '100%', '100%', '900px']}
        mx="auto"
        backgroundColor="white"
        mt={[0, 0, 0, 0, 0, '-160px']}
        mb={2}
        px={[0, 0, 0, 0, 0, 4]}
        justifyContent="space-evenly"
        flexDirection={['column', 'column', 'column', 'column', 'row']}
        sx={{
          boxShadow: '0 1px 20px 0px rgb(0 0 0 / 10%)',
        }}
      >
        <Flex flexDirection="column" my="auto" py={[2, 2, 6]} alignItems="center">
          <Flex mb={2}>
            <Text fontSize="20px">Number of friends you sign up</Text>
            <Box ml={1}>
              <Tooltip
                label="Number of friends you sign up"
                message="The number of people that have directly signed up and been approved for a VITAL Card using your unique link."
              />
            </Box>
          </Flex>
          <CalculatorControlBlock
            onLeftClick={decrementDirectReferrals}
            onRightClick={incrementDirectReferrals}
            value={directReferrals}
            responsiveFontSize
          />
        </Flex>
        <Box
          width={['100%', '100%', '100%', '100%', '2px']}
          height={['2px', '2px', '2px', '2px', '260px']}
          sx={{ background: 'rgba(224, 224, 224, 0.72)' }}
        />
        <Flex flexDirection="column" my="auto" py={[2, 2, 6]} alignItems="center">
          <Flex mb={2}>
            <Text fontSize="20px">Average signups by each friend</Text>
            <Box ml={1}>
              <Tooltip
                label="Average signups by each friend"
                message="The number of signups that you expect each friend to get as well as the number of signups each of their friends gets."
              />
            </Box>
          </Flex>
          <CalculatorControlBlock
            onLeftClick={decrementIndirectReferrals}
            onRightClick={incrementIndirectReferrals}
            value={indirectReferrals}
            responsiveFontSize
          />
        </Flex>
      </Flex>
    </Box>
  )
}

export default DashboardCalculator
