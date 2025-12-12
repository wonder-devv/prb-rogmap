import React from 'react'

import { Flex, Image } from '../../elements'
import { HomepageHeaderLogo, HomepageHeroMobile, HomepageHeroDesktop } from '../../../images'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'

import GradientText from '../../atoms/GradientText'
import HomepageHeaderText from '../../atoms/Homepage/HomepageHeaderText'

const TopSection: React.FC = () => {
  return (
    <Flex flexDirection="column" mt={[3, 3, 3, 3, 6, 6, '60px']}>
      <Flex
        justifyContent="center"
        flexDirection={['column', 'column', 'column', 'column', 'row']}
        alignItems="center"
      >
        <Flex
          width={['210px', '210px', '210px', '210px', '210px', '300px', '320px']}
          height="100%"
          alignItems="center"
          mr={[0, 0, 0, 0, 3]}
        >
          <Image src={HomepageHeaderLogo} />
        </Flex>

        <Flex
          flexDirection="column"
          mt={[3, 3, 3, 3, 0]}
          alignItems={['center', 'center', 'center', 'center', 'flex-start']}
        >
          <GradientText fontSize={['16px', '16px', '16px', '24px', '24px', '32px']}>
            The credit card that pays you to
          </GradientText>
          <HomepageHeaderText fontSize={['16px', '16px', '16px', '24px', '24px', '32px']}>
            share and spend responsibly
          </HomepageHeaderText>
        </Flex>
      </Flex>
      {useCheckMobileScreen() ? (
        <Flex mt={3}>
          <Image src={HomepageHeroMobile} />
        </Flex>
      ) : (
        <Flex mt={5}>
          <Image src={HomepageHeroDesktop} width="100vw" />
        </Flex>
      )}
    </Flex>
  )
}

export default TopSection
