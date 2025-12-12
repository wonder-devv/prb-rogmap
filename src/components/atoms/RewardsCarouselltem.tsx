import React, { useContext } from 'react'

import { Box, Image, Flex, Text } from '../elements'
import { currentRewardsLevel, rewardsLevel } from '../../utils/rewards'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { RewardsLevelPerk } from '../../types'
import { useTheme } from '../../hooks/useTheme'
import icons from '../icons'

import Icon from '../atoms/Icon'
import WhiteCircle from './WhiteCircle'

// TODO: REMOVE AFTER BETA

interface IRewardsCarouselItemItemProps {
  reward: RewardsLevelPerk
  index: number
}

const RewardsCarouselItem: React.FC<IRewardsCarouselItemItemProps> = ({ reward, index }) => {
  const { vitalStats } = useContext(CurrentUserContext)
  const { fonts, fontSizes } = useTheme()

  const _currentRewardsLevel =
    vitalStats === null ? rewardsLevel.VITAL_CARD : currentRewardsLevel(vitalStats)

  return (
    <Flex
      pt={_currentRewardsLevel - 1 === index ? 0 : 2}
      alignItems="center"
      style={{ position: 'relative' }}
    >
      <Flex flexDirection={['row', 'row', 'row', 'column']} alignItems="center">
        <WhiteCircle
          width={_currentRewardsLevel - 1 === index ? 130 : 100}
          height={_currentRewardsLevel - 1 === index ? 130 : 100}
        >
          <Image
            src={reward.carouselImage}
            width={_currentRewardsLevel - 1 === index ? '130px' : '100px'}
          />
          <Box
            sx={{
              position: 'absolute',
              top: _currentRewardsLevel - 1 === index ? '6px' : '10px',
              right: _currentRewardsLevel - 1 === index ? '12px' : '0px',
            }}
          >
            <WhiteCircle width={20} height={20}>
              <Box margin="auto">
                {_currentRewardsLevel - 1 >= index && !reward.showLockedOverride?.(vitalStats!) ? (
                  <Icon icon={icons['ic_unlock']} width={14} height={12} />
                ) : (
                  <Icon icon={icons['ic_lock']} height={11} width={14} />
                )}
              </Box>
            </WhiteCircle>
          </Box>
        </WhiteCircle>

        <Flex
          flexDirection="column"
          ml={[4, 4, 4, 0]}
          pl={_currentRewardsLevel - 1 === index ? 0 : [2, 2, 2, 0]}
          width={['128px', '128px', '128px', 'auto']}
        >
          <Text
            textAlign={['start', 'start', 'start', 'center']}
            mt={_currentRewardsLevel - 1 === index ? [2] : [0, 0, 0, 4]}
            fontFamily={fonts.secondary}
            color="#4B4B4B"
            fontSize={fontSizes[1]}
          >
            {reward.label}
          </Text>
          {!!reward.qualificationText &&
          !!vitalStats &&
          !reward.hideQualificationText?.(vitalStats) ? (
            <Text
              textAlign={['start', 'start', 'start', 'center']}
              mt={1}
              fontFamily={fonts.secondary}
              color="#8B8B8B"
              fontSize={fontSizes[1]}
            >
              {reward.qualificationText}
            </Text>
          ) : (
            <Box mt="28px" />
          )}
        </Flex>
      </Flex>
    </Flex>
  )
}

export default RewardsCarouselItem
