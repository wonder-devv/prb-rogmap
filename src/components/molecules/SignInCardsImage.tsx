import React from 'react'
import { Box, Image } from '../elements'

import { MediaQueries as Mq } from '../../styles/settings/theme'

import { SignInAvatar, SignInCard } from '../../images'

import icons from '../icons'

import Icon from '../atoms/Icon'
import PositionRelativeWrapper from '../atoms/PositionRelativeWrapper'

const SignInCardsImage: React.FC = () => {
  return (
    <PositionRelativeWrapper
      width={['366.5px', '366.5px', '366.5px', '550px', '550px', '550px', '600px', '600px']}
      height={['auto', 'auto', 'auto', 'auto', 'auto', '497px', '663px']}
      mt={[8, 8, 8, 8, 8, 14]}
      mb={[0, 0, 0, 4, 24, 0]}
    >
      <Box
        sx={{
          zIndex: -1,
          left: '-40px',
          position: 'absolute',
          transform: 'scale(0.75)',
          [Mq.sm]: {
            zIndex: 1,
            position: 'relative',
          },
          [Mq.xl]: {
            transform: 'revert',
          },
        }}
      >
        <Icon icon={icons['ic_sign_in_collage']} width={259} height={290} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          zIndex: -2,
          transform: 'scale(0.6)',
          top: 0,
          left: 0,
          [Mq.sm]: {
            transform: 'scale(0.75)',
            top: 0,
            left: '80px',
          },
          [Mq.md]: {
            left: '120px',
          },
          [Mq.xl]: {
            transform: 'revert',
            left: '120px',
          },
        }}
      >
        <Icon icon={icons['ic_sign_in_ellipse']} width={423} height={423} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          top: '130px',
          left: '30px',
          [Mq.sm]: {
            left: '80px',
          },
          [Mq.md]: {
            top: '170px',
            left: '100px',
          },
          [Mq.xl]: {
            top: '180px',
            left: '40px',
          },
        }}
      >
        <Image src={SignInAvatar} style={{ borderRadius: '100%' }} width={40} height={40} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          zIndex: -1,
          transform: 'scale(0.75)',
          top: -1,
          left: '190px',
          [Mq.sm]: {
            top: '-50px',
            left: '200px',
          },
          [Mq.md]: {
            top: '-50px',
            left: '280px',
          },
          [Mq.xl]: {
            transform: 'revert',
            top: '-120px',
            left: '300px',
          },
        }}
      >
        <Icon icon={icons['ic_sign_in_rewards']} width={102} height={102} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          transform: 'scale(0.75)',
          top: '180px',
          left: '280px',
          [Mq.sm]: {
            top: '200px',
            left: '380px',
          },
          [Mq.md]: {
            top: '200px',
            left: '425px',
          },
          [Mq.xl]: {
            transform: 'revert',
            top: '250px',
            left: '480px',
          },
        }}
      >
        <Icon icon={icons['ic_sign_in_share_link']} width={116} height={116} />
      </Box>
      <Box
        sx={{
          marginTop: '100px',
          zIndex: 1,
          [Mq.sm]: {
            position: 'absolute',
            top: '-50px',
            left: 0,
          },
          [Mq.xl]: {
            top: '-70px',
            left: '-70px',
          },
        }}
        width={['366.5px', '366.5px', '366.5px', '550px', '550px', '550px', '733px']}
      >
        <Image
          src={SignInCard}
          width={['366.5px', '366.5px', '550px', '550px', '550px', '550px', '733px']}
        />
      </Box>
    </PositionRelativeWrapper>
  )
}

export default SignInCardsImage
