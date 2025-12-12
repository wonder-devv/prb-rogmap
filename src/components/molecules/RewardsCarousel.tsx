import React, { Fragment } from 'react'

import { Box, Flex } from '../elements'
import { MediaQueries as Mq, styled } from '../../styles/settings/theme'
import icons from '../icons'

import { rewardsLevelPerks } from '../../utils/rewards'
import Icon from '../atoms/Icon'
import RewardsCarouselItem from '../atoms/RewardsCarouselltem'

// TODO: REMOVE AFTER BETA

const Spacer = styled(Box)`
  width: 4px;
  height: 12px;
  border-radius: 8px;
  background-color: #dedede;

  ${Mq.sm} {
    width: 12px;
    height: 4px;
  }
`

const RewardsCarousel: React.FC = () => {
  const rewardsLevelPerksList = Object.values(rewardsLevelPerks)

  return (
    <>
      <Flex
        width="100%"
        justifyContent={['center', 'center', 'center', 'space-between']}
        flexDirection={['column', 'column', 'column', 'row']}
        alignItems={['center', 'center', 'center', 'start']}
        sx={{
          display: 'flex',
          height: 'auto',
          [Mq.sm]: {
            display: 'none',
            height: 0,
          },
          [Mq.md]: {
            display: 'flex',
            height: 'auto',
          },
        }}
      >
        {rewardsLevelPerksList.map((reward, index) => (
          <Fragment key={Math.random()}>
            <RewardsCarouselItem reward={reward} index={index} />
            {index < rewardsLevelPerksList.length - 1 ? (
              <Box width={['156px', '156px', '156px', 'auto']}>
                <Spacer mt={[4, 4, 4, 8]} mb={[4, 4, 4, 0]} mx={[0, 0, 0, 'auto']} />
              </Box>
            ) : null}
          </Fragment>
        ))}
      </Flex>
      <Flex
        flexDirection="column"
        mx="auto"
        sx={{
          display: 'none',
          height: 0,
          [Mq.sm]: {
            display: 'flex',
            height: 'auto',
          },
          [Mq.md]: {
            display: 'none',
            height: 0,
          },
        }}
      >
        <Flex mx="auto">
          {rewardsLevelPerksList.slice(0, 3).map((reward, index) => (
            <Fragment key={Math.random()}>
              <RewardsCarouselItem reward={reward} index={index} />
              {index === 2 ? (
                <Box mt="54px" ml={6}>
                  <Icon icon={icons['ic_right_connector']} height={40} width={4} />
                </Box>
              ) : (
                <Spacer mt={8} mx={6} />
              )}
            </Fragment>
          ))}
        </Flex>
        <Flex mr="auto" mt={3}>
          <Box mt="54px" mr="38px">
            <Icon icon={icons['ic_left_connector']} height={40} width={4} />
          </Box>
          {rewardsLevelPerksList.slice(3, 5).map((reward, index) => (
            <Fragment key={Math.random()}>
              <RewardsCarouselItem reward={reward} index={index + 3} />
              {index === 0 ? <Spacer mt={8} mx={6} /> : null}
            </Fragment>
          ))}
        </Flex>
      </Flex>
    </>
  )
}

export default RewardsCarousel
