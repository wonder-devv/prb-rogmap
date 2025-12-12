import React from 'react'
import GradientText from '../../atoms/GradientText'
import HomepageHeaderText from '../../atoms/Homepage/HomepageHeaderText'
import { Flex, Text, Image } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import { MainImg, EvolveLogo } from '../../../images'
import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import SmallText from '../../atoms/LandingPage/SmallText'

interface IHeroSection {
  title: Array<string>
  description: string
  summary: Array<string>
}

const HeroSection: React.FC<IHeroSection> = ({ title, description, summary }) => {
  const { fonts } = useTheme()
  return (
    <Flex flexDirection="column" mt={[6, 6, 6, 8, 8]}>
      <GradientText fontSize={['32px', '32px', '32px', '48px', '48px']} maxWidth="fit-content">
        {title[0]}
      </GradientText>
      <HomepageHeaderText fontSize={['32px', '32px', '32px', '48px', '48px']}>
        {title[1]}
      </HomepageHeaderText>
      <Text
        fontFamily={fonts.secondary}
        fontWeight={400}
        fontSize={['18px', '18px', '18px', '24px', '24px']}
        my={[2, 2, 2, 4, 4]}
      >
        {description}
      </Text>
      {useCheckMobileScreen(1080) ? <Image src={MainImg} mt={2} width="100%" /> : null}
      <ApplyNowCTA position={['center', 'center', 'center', 'center', 'center', 'left']} />
      <Flex
        flexDirection="column"
        mt={[2, 2, 2, 4, 4]}
        width={['100%', '100%', '100%', '100%', '100%', '35%', '45%']}
        mr={[0, 0, 0, 0, '10%']}
      >
        {summary.map((text, index) => (
          <Flex mt={4} key={index}>
            <SmallText>{text}</SmallText>
          </Flex>
        ))}
      </Flex>
      <Flex
        justifyContent={['center', 'center', 'center', 'center', 'start']}
        mt={[4, 4, 4, 4, 8]}
        mx={['-24px', 0, 0, 0, 0]}
      >
        <Image alignSelf="center" mr={1} src={EvolveLogo} height="13px" width="13px" />
        <Text
          fontFamily={fonts.secondary}
          fontWeight={400}
          fontSize={['12px', '12px', '12px', '12px', '14px']}
          alignSelf="center"
        >
          VITAL credit cards are issued by Evolve Bank & Trust, Member FDIC.
        </Text>
      </Flex>
    </Flex>
  )
}

export default HeroSection
