import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'

import { useTheme } from '../../hooks/useTheme'
import {
  Adam,
  Austin,
  Andres,
  Andrew,
  Chris,
  ChrisValentine,
  Edward,
  Elena,
  Joseph,
  Kevin,
  Madhavi,
  Nour,
  Rachel,
} from '../../images'
import icons from '../icons'
import { MediaQueries as Mq } from '../../styles/settings/theme'

import Icon from '../atoms/Icon'
import { Box, Flex, Text } from '../elements'
import FoundersBlock from '../molecules/FoundersBlock'
import TeamMemberBlock from '../molecules/TeamMemberBlock'
import StaticContentWrapper from '../atoms/StaticContentWrapper'
import PositionRelativeWrapper from '../atoms/PositionRelativeWrapper'

const About: React.FC = () => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Fragment>
      <Helmet>
        <title>About - Mission Statement - VITAL Card</title>
        <meta name="title" content="About - Mission Statement - VITAL Card" />
        <meta
          name="description"
          content="VITAL's mission is to empower our members with income opportunities earned from community building."
        />
      </Helmet>
      <StaticContentWrapper>
        <Flex
          mt={[10, 10, 14, 14, 16]}
          px={[0, 4]}
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text
            color={colors.black}
            fontSize={[fontSizes[4], fontSizes[4], fontSizes[4], fontSizes[6]]}
          >
            Our Mission
          </Text>
          <Box
            sx={{
              zIndex: -1,
              position: 'absolute',
              left: '-20px',
              top: '-45px',
              transform: 'scale(0.75)',
              [Mq.xs]: {
                display: 'none',
              },
            }}
          >
            <Icon icon={icons['ic_our_mission_mobile_left']} width={242} height={180} />
          </Box>
          <Box
            sx={{
              zIndex: -1,
              position: 'absolute',
              right: '0px',
              top: '5px',
              transform: 'scale(0.75)',
              [Mq.xs]: {
                display: 'none',
              },
            }}
          >
            <Icon icon={icons['ic_our_mission_mobile_right']} width={106} height={127} />
          </Box>
          <Box
            sx={{
              zIndex: -1,
              position: 'absolute',
              right: '15px',
              top: '200px',
              transform: 'scale(0.75)',
              [Mq.xs]: {
                display: 'none',
              },
            }}
          >
            <Icon icon={icons['ic_our_mission_mobile_bottom_right']} width={88} height={88} />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              display: 'none',
              [Mq.xs]: {
                display: 'block',
                top: '-50px',
                left: '0px',
                right: '0px',
                transform: 'scale(0.85)',
              },
              [Mq.sm]: {
                top: '10px',
                left: '100px',
                transform: 'unset',
              },
            }}
          >
            <Icon icon={icons['ic_about_mission_collage']} width={554} height={781} />
          </Box>
          <Text
            mt={[2, 2, 2, 4]}
            mb={[8, 8, 16]}
            fontSize={[fontSizes[2], fontSizes[2], fontSizes[2], fontSizes[3]]}
            color={colors.black}
            fontFamily={fonts.secondary}
            textAlign="center"
            maxWidth="750px"
          >
            VITAL Card's mission is to empower our members &amp; future users with income
            opportunities earned from community building and responsible spending.
          </Text>
        </Flex>

        <Flex mx="auto" alignItems="center" flexDirection={['column', 'column', 'row']}>
          <Box
            sx={{
              marginBottom: -3,
              [Mq.xs]: {
                marginLeft: -88,
              },
              [Mq.sm]: {
                marginBottom: -80,
              },
            }}
          >
            <Icon icon={icons['ic_meet_our_team']} width={88} height={88} />
          </Box>
          <Text
            textAlign="center"
            mt={[4, 4, 4, 8]}
            color={colors.black}
            fontSize={[fontSizes[3], fontSizes[3], fontSizes[3], fontSizes[5]]}
          >
            Meet Our Team
          </Text>
        </Flex>

        <Box mt={[6, 6, 6, 14]}>
          <TeamMemberBlock
            imageSrc={Chris}
            emphasized
            header="Chris Bridges"
            subHeader="CEO &amp; Co-founder"
            summary="Chris is a serial tech entrepreneur, previously CEO &amp; Co-founder of Vessix – tech enabled virtual credit card / software company in aviation, which was acquired by Flying Software Labs in 2017. Chris has over 15 years of payment industry experience."
          />
          <TeamMemberBlock
            imageSrc={Adam}
            emphasized
            header="Adam Spencer"
            subHeader="COO &amp; Co-founder"
            summary="Adam has a 20+ year career driving: sales, strategy, organizational planning and operations, in senior executive management leadership positions at two of the largest global financial institutions (JP Morgan, BBVA)."
          />
          <TeamMemberBlock
            imageSrc={Joseph}
            header="Joseph Cohen"
            subHeader="CTO"
            summary="Joseph Cohen, former VP of information systems and e-Commerce at AutoLand Inc/TrueCar inc. and CTO at OrderMarket Inc. has more than 20 years' experience in system architecture design and management. Joseph is an expert in the core programming languages required to build IT systems."
          />
          <TeamMemberBlock
            imageSrc={Andrew}
            header="Andrew Jimenez"
            subHeader="Technical program manager"
            summary="Andrew Jimenez is a technical program manager specializing in business and operations support systems. He has worked with the largest entertainment divisions such as Hulu, Amazon, AT&T and Disney, working on scalable global software, cloud revenue solutions, and subscriber-based OTT services."
          />
          <TeamMemberBlock
            imageSrc={Madhavi}
            header="Madhavi Jandhyala"
            subHeader="Product manager"
            summary="Maddie is a product manager and strategist with a passion for emerging technologies. An entrepreneur with a background in product design, design thinking, and architecture, her expertise lies in giving shape to abstract concepts while building products from the ground up. Her experience includes shaping products for real estate investments and first-to-market fintech solutions."
          />
          <TeamMemberBlock
            imageSrc={Edward}
            header="Edward Cody"
            subHeader="Vice president of analytics"
            summary="Ed is an expert in data analytics &amp; corporate performance management consulting. Previously, Practice Director (VP) of Financial Management Consulting. He has 17 years of experience, holds technical certifications across analytics technologies, and is a speaker at technical industry forums."
          />
          <TeamMemberBlock
            imageSrc={Andres}
            header="Andrés Marrelli"
            subHeader="Chief marketing officer"
            summary="Andrés Marrelli is an economist and MBA with a long track in marketing, focusing on analytics, growth, performance, and branding.  He has experience in large companies, Natura &amp; Co., LVMH - Christian Dior, Henkel, and startups, Hairstory."
          />
          <TeamMemberBlock
            imageSrc={Nour}
            header="Nour Kodeih"
            subHeader="Senior lead software engineer"
            summary="Nour is a full-stack software engineer with a financial background. She transitioned from the financial industry into the tech industry to fulfill her love of building things after several years of developing web and mobile applications in her free time. At VITAL she finds the perfect blend of both backgrounds and expertise. Nour previously led UI/UX at Philosophie before joining VITAL."
          />
          <TeamMemberBlock
            imageSrc={Elena}
            header="Elena Vid"
            subHeader="Lead designer"
            summary="Elena is a product designer with background in visual and web design and user research. She has over 14 years of experience in the e-commerce, game, and advertising industries. Elena previously led design at Philosophie before joining VITAL."
          />
          <TeamMemberBlock
            imageSrc={Austin}
            header="Austin Adam"
            subHeader="Full stack engineer"
            summary="As a full stack engineer, Austin strives to create user experiences that are unforgettable. From developing video games, to making interactive web applications, Austin's creative mind and undying passion for code helps him always keep things new and innovative."
          />
          <TeamMemberBlock
            imageSrc={Rachel}
            header="Rachel Brooks"
            subHeader="Copywriter"
            summary="Rachel Brooks is a copywriter with a background in news gathering and SEO marketing. With a varied content generation background, she always looks to form the most informed user experience. She looks to give the latest insights in each article, so that readers can make decisions based on the latest, fact-checked developments."
          />
          <PositionRelativeWrapper width="100px" mx="auto">
            <Box
              sx={{
                position: 'absolute',
                zIndex: -1,
                transform: 'scale(0.75)',
                left: '-130px',
                bottom: '-35px',
                [Mq.sm]: {
                  transform: 'unset',
                },
              }}
            >
              <Icon icon={icons['ic_advisors_collage']} width={125} height={303} />
            </Box>
            <Text
              textAlign="center"
              mt={[16, 16, 16, 16, 32]}
              mb={[8, 8, 8, 16]}
              color={colors.black}
            >
              <h3>Advisors</h3>
            </Text>
          </PositionRelativeWrapper>

          <TeamMemberBlock
            isAdvisor
            imageSrc={Kevin}
            header="Kevin Burke"
            subHeader="Advisor"
            summary="Kevin Burke is an innovative and entrepreneurial C-level business, marketing, and communications executive with exceptional strategic, and business development skills. He has experience across a range of industries with leading brands like Amazon, American Express, AT&amp;T, Chevron, Microsoft, Peloton, Square and Visa."
          />
          <TeamMemberBlock
            isAdvisor
            imageSrc={ChrisValentine}
            header="Chris Valentine"
            subHeader="Advisor"
            summary="Prior to Co-founding Celeres, Mr. Valentine the Co-founder of TSU Capital, a boutique financial firm offering capital raising and advisory services for institutional clients. Prior to forming TSU, Chris was one of the Co-founders and head of Investment Banking at Bonwick Capital Partners, a boutique investment bank in NYC. Mr. Valentine also founded Dubai-based consulting firm Valentine &amp; Company and he was a Director – Private Equity &amp; Real Estate at Istithmar World where he co-managed a $3.8Bn portfolio. He has served as a member of almost two dozen boards of directors for financial services companies internationally."
          />
        </Box>
      </StaticContentWrapper>
      <FoundersBlock />
    </Fragment>
  )
}

export default About
