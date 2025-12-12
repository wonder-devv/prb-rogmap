import React from 'react'

import { GoldCard, RoseGoldCard, BlackCard, SilverCard } from '../../images'
import { MediaQueries as Mq, styled } from '../../styles/settings/theme'
import icons from '../icons'

import { Box, Flex } from '../elements'
import ImageCenter from '../atoms/ImageCenter'
import Icon from '../atoms/Icon'

const Container = styled(Flex)`
  position: relative;
  margin-top: 30px;
  width: 309px;
  height: 260px;

  ${Mq.xs} {
    width: 515px;
    height: 430px;
  }

  ${Mq.md} {
    margin-top: 0;
  }
`

const RoseGoldCardContainer = styled(Box)`
  position: absolute;
  top: 15px;
  left: 144px;
  width: 165px;
  height: 207px;
  z-index: -1;
  animation: float 8s ease-in-out infinite;
  @keyframes float {
    0% {
      transform: translatey(0px);
    }
    60% {
      transform: translatey(-20px);
      ${Mq.sm} {
        transform: translatey(-100px);
      }
    }
    100% {
      transform: translatey(0px);
    }
  }

  ${Mq.xs} {
    width: 275px;
    height: 345px;
    left: 240px;
    top: 30px;
  }
`
const SliverCardContainer = styled(Box)`
  position: absolute;
  top: 65px;
  left: 0;
  z-index: -2;
  width: 165px;
  height: 140px;
  animation: float 8s ease-in-out infinite;

  ${Mq.xs} {
    top: 110px;
    width: 275px;
    height: 233px;
  }
`

const BlackCardContainer = styled(Box)`
  position: absolute;
  width: 228px;
  height: 250px;
  top: -15px;
  left: 40px;

  animation: float 8s ease-in-out infinite;

  ${Mq.xs} {
    left: 80px;
    top: -20px;
    width: 380px;
    height: 418px;
  }
`

const GoldCardContainer = styled(Box)`
  position: absolute;
  width: 165px;
  height: 197px;
  top: 0;
  left: 30px;

  animation: float 8s ease-in-out infinite;

  ${Mq.xs} {
    top: 0px;
    left: 40px;
    width: 275px;
    height: 329px;
  }
`

const EllipseContainer = styled(Box)`
  z-index: -3;
  position: absolute;
  bottom: 0px;
  animation: float 8s ease-in-out infinite;

  svg {
    transform: scale(0.75);
  }

  ${Mq.xs} {
    bottom: 40px;
    svg {
      transform: revert;
    }
  }
`
const CircleContainer = styled(Box)`
  z-index: -3;
  position: absolute;
  bottom: 40px;
  left: 30px;
  animation: circleFloat 8s ease-in-out infinite;

  @keyframes circleFloat {
    0% {
      transform: translate(0px, 0px);
    }
    60% {
      transform: translate(-5px, -5px);
      ${Mq.sm} {
        transform: translate(-20px, -20px);
      }
    }
    100% {
      transform: translate(0px, 0px);
    }
  }

  ${Mq.xs} {
    bottom: 100px;
    left: 70px;
  }
`

const SquareContainer = styled(Box)`
  z-index: -3;
  position: absolute;
  bottom: 60px;
  right: 0px;
  animation: squareFloat 8s ease-in-out infinite;

  @keyframes squareFloat {
    0% {
      transform: translate(0px, 0px);
    }
    60% {
      transform: translate(10px, -10px);
      ${Mq.sm} {
        transform: translate(30px, -30px);
      }
    }
    100% {
      transform: translate(0px, 0px);
    }
  }

  ${Mq.xs} {
    bottom: 140px;
    right: 20px;
  }
`

const BottomDotContainer = styled(Box)`
  z-index: -2;
  position: absolute;
  animation: dotFloat 8s ease-in-out infinite;
  right: 140px;
  bottom: 0;

  @keyframes dotFloat {
    0% {
      transform: translate(0px, 0px);
    }
    60% {
      transform: translate(4px, 2px);
      ${Mq.sm} {
        transform: translate(10px, 5px);
      }
    }
    100% {
      transform: translate(0px, 0px);
    }
  }

  ${Mq.xs} {
    bottom: 0px;
    right: 200px;
  }
`

const TopDotContainer = styled(Box)`
  z-index: -2;
  position: absolute;
  animation: float 8s ease-in-out infinite;
  top: 0;
  right: 0;

  ${Mq.xs} {
    top: 20px;
    right: 0;
  }

  ${Mq.lg} {
    top: -20px;
    right: 0;
  }
`

const PremiumCardsImageBlock: React.FC = () => {
  return (
    <Container justifyContent="center" alignItems="center">
      <SliverCardContainer>
        <ImageCenter src={SilverCard} alt="VITAL premium credit cards" />
      </SliverCardContainer>
      <GoldCardContainer>
        <ImageCenter src={GoldCard} alt="VITAL premium credit cards" />
      </GoldCardContainer>
      <BlackCardContainer>
        <ImageCenter src={BlackCard} alt="VITAL premium credit cards" />
      </BlackCardContainer>
      <CircleContainer>
        <Icon icon={icons['ic_homepage_cards_circle']} height={30} width={34} />
      </CircleContainer>
      <EllipseContainer>
        <Icon icon={icons['ic_homepage_cards_ellipse']} height={266} width={266} />
      </EllipseContainer>
      <BottomDotContainer>
        <Icon icon={icons['ic_homepage_cards_dot']} height={29} width={32} />
      </BottomDotContainer>
      <SquareContainer>
        <Icon icon={icons['ic_homepage_cards_square']} height={33} width={30} />
      </SquareContainer>
      <TopDotContainer>
        <Icon icon={icons['ic_homepage_cards_dot']} height={29} width={32} />
      </TopDotContainer>
      <RoseGoldCardContainer>
        <ImageCenter src={RoseGoldCard} alt="VITAL premium credit cards" />
      </RoseGoldCardContainer>
    </Container>
  )
}

export default PremiumCardsImageBlock
