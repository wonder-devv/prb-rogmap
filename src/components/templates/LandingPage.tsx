import React from 'react'
import { Flex } from '../elements'
import SupImageSection from '../organisms/LandingPage/SupImageSection'
import Header from '../organisms/LandingPage/Header'
import HeroSection from '../organisms/LandingPage/HeroSection'
import Wrapper from '../atoms/LandingPage/Wrapper'
import FlexWithBg from '../atoms/LandingPage/ImageBg'
import Footer from '../organisms/LandingPage/Footer'

interface ILandingPage {
  title: Array<string>
  description: string
  summary: Array<string>
  mainImg: string
  suppImage: Array<{ image: string; text: string }>
}

const LandingPage: React.FC<ILandingPage> = ({
  title,
  description,
  summary,
  mainImg,
  suppImage,
}) => {
  return (
    <Flex flexDirection="column" height="100%">
      <Wrapper>
        <FlexWithBg
          image={mainImg}
          mt={['54px', '54px', '54px', '54px', '114px']}
          pl={4}
          pr={[4, 4, 4, 4, 4, 0]}
        >
          <Header />
          <HeroSection title={title} description={description} summary={summary} />
        </FlexWithBg>
      </Wrapper>
      <SupImageSection images={suppImage} />
      <Footer />
    </Flex>
  )
}

export default LandingPage
