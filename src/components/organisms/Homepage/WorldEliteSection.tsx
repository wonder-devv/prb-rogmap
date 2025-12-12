import React, { Fragment, useEffect, useState } from 'react'

import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import { Box, Flex, Image, Text } from '../../elements'
import {
  HomepageBottomConcierge,
  HomepageBottomLiability,
  HomepageBottomProtection,
  HomepageBottomService,
} from '../../../images'
import { useTheme } from '../../../hooks/useTheme'

import GradientText from '../../atoms/GradientText'
import HomepageMobileSectionWrapper from '../../atoms/Homepage/HomepageMobileSectionWrapper'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import HomepageHeaderText from '../../atoms/Homepage/HomepageHeaderText'
import BlueBullet from '../../atoms/BlueBullet'
import icons from '../../icons'
import Icon from './../../atoms/Icon'
import useVisibility from '../../../hooks/useVisibility'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'

const MetalCardSection: React.FC = () => {
  const [topSectionIsVisible, topSectionElement] = useVisibility<HTMLDivElement>()
  const [animateTopSection, setAnimateTopSection] = useState(false)
  const [bottomSectionIsVisible, bottomSectionElement] = useVisibility<HTMLDivElement>()
  const [animateBottomSection, setAnimateBottomSection] = useState(false)

  useEffect(() => {
    if (!animateTopSection && topSectionIsVisible) setAnimateTopSection(true)
  }, [animateTopSection, topSectionIsVisible])

  useEffect(() => {
    if (!animateBottomSection && bottomSectionIsVisible) setAnimateBottomSection(true)
  }, [animateBottomSection, bottomSectionIsVisible])
  return (
    <HomepageSectionWrapper ref={topSectionElement as React.RefObject<HTMLDivElement>}>
      {useCheckMobileScreen() ? (
        <HomepageMobileSectionWrapper>
          <MobileScrollAnimationWrapper animation="fadeInUp">
            <GradientText
              fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}
              textAlign="center"
            >
              Access MasterCard
            </GradientText>

            <GradientText
              fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}
              textAlign="center"
            >
              World Elite
            </GradientText>

            <HomepageHeaderText fontSize={['14px', '14px', '24px']} textAlign="center" mt={2}>
              VITAL Card gives YOU access to the highest tier of
            </HomepageHeaderText>

            <HomepageHeaderText
              fontSize={['14px', '14px', '24px']}
              textAlign="center"
              mt={1}
              ref={bottomSectionElement as React.RefObject<HTMLDivElement>}
            >
              MasterCard’s World Card services:
            </HomepageHeaderText>
          </MobileScrollAnimationWrapper>
          <MobileScrollAnimationWrapper animation="fadeInUp">
            <Flex
              justifyContent="space-between"
              alignItems="center"
              width="100%"
              mx="auto"
              mt={6}
              flexDirection="column"
            >
              <LineItem text="zero liability protection" imageSource={HomepageBottomLiability} />
              <LineItem
                text="ID and cell phone protection"
                imageSource={HomepageBottomProtection}
              />
              <LineItem text="Global emergency services" imageSource={HomepageBottomService} />
              <LineItem text="Concierge and travel perks" imageSource={HomepageBottomConcierge} />
            </Flex>
            <Flex>
              <Box
                maxWidth="100%"
                display="grid"
                mb={6}
                mt={6}
                mx="auto"
                sx={{
                  gridTemplateColumns: 'repeat(2, min-content)',
                  columnGap: '32px',
                  rowGap: '32px',
                  justifyItems: 'start',
                }}
              >
                <Icon icon={icons['ic_shoprunner']} height={150} width={22} />
                <Icon icon={icons['ic_lyft']} height={31} width={22} />
                <Icon icon={icons['ic_hellofresh']} height={94} width={22} />
                <Icon icon={icons['ic_doordash']} height={142} width={22} />
                <Icon icon={icons['ic_fandango']} height={116} width={22} />
                <Icon icon={icons['ic_priceless']} height={134} width={22} />
              </Box>
            </Flex>
          </MobileScrollAnimationWrapper>
        </HomepageMobileSectionWrapper>
      ) : (
        <Fragment>
          <SlideInAnimationWrapper
            flexDirection="column"
            alignItems="center"
            animate={animateTopSection}
          >
            <GradientText fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}>
              Access MasterCard World Elite
            </GradientText>
            <HomepageHeaderText fontSize="24px" textAlign="center" mt={2}>
              VITAL Card gives YOU access to the highest tier of
            </HomepageHeaderText>
            <Box ref={bottomSectionElement as React.RefObject<HTMLDivElement>} />
            <HomepageHeaderText fontSize="24px" textAlign="center" mt={1}>
              MasterCard’s World Card services:
            </HomepageHeaderText>
          </SlideInAnimationWrapper>
          <SlideInAnimationWrapper
            justifyContent="space-between"
            alignItems="center"
            maxWidth={['100%', '100%', '95%', '800px', '950px', '950px', '1100px']}
            width="100%"
            mx="auto"
            mt={[6, 6, 7, 7, 13]}
            flexDirection={['column', 'column', 'row']}
            animate={animateBottomSection}
          >
            <LineItem text="zero liability protection" imageSource={HomepageBottomLiability} />
            <LineItem text="ID and cell phone protection" imageSource={HomepageBottomProtection} />
            <LineItem text="Global emergency services" imageSource={HomepageBottomService} />
            <LineItem text="Concierge and travel perks" imageSource={HomepageBottomConcierge} />
          </SlideInAnimationWrapper>
          <SlideInAnimationWrapper animate={animateBottomSection}>
            <Box
              maxWidth={['100%', '100%', '95%', '800px', '950px', '950px', '1100px']}
              display="grid"
              mb={[6, 6, 8, 8, 13]}
              mt={[6, 6, 6, 10]}
              mx="auto"
              sx={{
                gridTemplateColumns: [
                  'repeat(2, min-content)',
                  'repeat(3, min-content)',
                  'repeat(3, min-content)',
                  'repeat(3, min-content)',
                  'repeat(3, min-content)',
                  'repeat(6, min-content)',
                ],
                columnGap: ['32px', '32px', '32px', '64px'],
                rowGap: '32px',
                justifyItems: ['start', 'center'],
              }}
            >
              <Icon icon={icons['ic_shoprunner']} height={150} width={22} />
              <Icon icon={icons['ic_lyft']} height={31} width={22} />
              <Icon icon={icons['ic_hellofresh']} height={94} width={22} />
              <Icon icon={icons['ic_doordash']} height={142} width={22} />
              <Icon icon={icons['ic_fandango']} height={116} width={22} />
              <Icon icon={icons['ic_priceless']} height={134} width={22} />
            </Box>
          </SlideInAnimationWrapper>
        </Fragment>
      )}
    </HomepageSectionWrapper>
  )
}

export default MetalCardSection

interface ILineItemProps {
  text: string
  imageSource: string
}

const LineItem: React.FC<ILineItemProps> = ({ text, imageSource }) => {
  const { colors, fonts } = useTheme()
  return (
    <Flex
      flexDirection="column"
      width={['205px', '205px', '150px', '150px', '205px', '205px', '205px']}
      alignItems="center"
    >
      <Flex alignItems={['center', 'center', 'flex-start', 'flex-start', 'center']}>
        <BlueBullet mr="4px" mt={[0, 0, '3px', '3px', 0]} />
        <Text
          fontFamily={fonts.primary_medium}
          fontSize="14px"
          color={colors.header}
          sx={{ textTransform: 'uppercase' }}
        >
          {text}
        </Text>
      </Flex>
      <Box mt={[3, 3, 3, 3, 3, 3, 5]}>
        <Image
          src={imageSource}
          width={['150px', '150px', '150px', '150px', '200px', '200px', '200px']}
        />
      </Box>
    </Flex>
  )
}
