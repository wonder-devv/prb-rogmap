import { paths } from '../../utils/Routes'
import { styled, MediaQueries as Mq } from '../../styles/settings/theme'
import { useTheme } from '../../hooks/useTheme'

import { Box, Flex, Text } from '../elements'
import { EvolveLogo, FacebookLogo, InstagramLogo, LinkedinLogo, TwitterLogo } from '../../images'
import { Image } from '../elements'
import HeaderLink from '../atoms/HeaderLink'
import Link from '../atoms/Link'

const { REACT_APP_FAQ_URL } = process.env

export const FooterColumn = styled(Flex)`
  flex-direction: column;
`

const FooterColumnRow = styled(Box)`
  grid-template-columns: 1.5fr 1fr;

  ${Mq.sm} {
    grid-template-columns: 1fr 1fr 1fr;
  }

  ${Mq.lg} {
    grid-template-columns: 1.25fr 1fr;
  }
  div {
    text-align: start;
  }
`
const FooterColumnRowAlt = styled(Box)`
  grid-template-columns: 1.25fr 1fr;

  ${Mq.lg} {
    grid-template-columns: 1.25fr 1fr;
  }
  div {
    text-align: start;
  }
`

const FooterContact = styled(Flex)`
  flex-direction: column;
`

const SocialIcons = styled(Flex)`
  justify-content: flex-start;
  align-items: center;

  img {
    margin-right: 16px;
  }
`

const Footer: React.FC = () => {
  const { colors, fonts, fontSizes } = useTheme()
  const footerTextProps = {
    color: 'white',
    fontFamily: fonts.secondary_book,
    fontSize: [fontSizes[0], fontSizes[0], fontSizes[0], '16px'],
  }

  const ContactLinks = (
    <>
      <FooterContact>
        <HeaderLink
          externalLink="mailto:support@vitalcard.com"
          label="Customer support"
          {...footerTextProps}
          mb={2}
        />
        <HeaderLink
          externalLink="mailto:support@vitalcard.com"
          label="support@vitalcard.com"
          {...footerTextProps}
        />
      </FooterContact>
      <FooterContact>
        <HeaderLink
          externalLink="mailto:press@vitalcard.com"
          label="Media inquiries"
          {...footerTextProps}
          mb={2}
        />
        <HeaderLink
          externalLink="mailto:press@vitalcard.com"
          label="press@vitalcard.com"
          {...footerTextProps}
        />
      </FooterContact>
    </>
  )

  const SocialIconsGroup = (
    <SocialIcons>
      <Link externalLink="https://www.facebook.com/vitalcreditcard">
        <Image src={FacebookLogo} width="32px" height="32px" />
      </Link>

      <Link externalLink="https://twitter.com/vitalcreditcard">
        <Image src={TwitterLogo} width="32px" height="32px" />
      </Link>

      <Link externalLink="https://www.instagram.com/vitalcreditcard">
        <Image src={InstagramLogo} width="32px" height="32px" />
      </Link>

      <Link externalLink="https://www.linkedin.com/company/vitalcard">
        <Image src={LinkedinLogo} width="32px" height="32px" />
      </Link>
    </SocialIcons>
  )

  return (
    <Flex width="100%" justifyContent="center" backgroundColor={colors.darkGrey}>
      <Flex
        width="100%"
        backgroundColor={colors.darkGrey}
        py={[4, 4, 4, 6]}
        pl={[6, 6, 6, '50px', '50px', '90px', '90px', 27]}
        pr={[6, 6, 6, '60px', '60px', '50px', '50px', 27]}
        alignItems="flex-start"
        justifyContent="space-between"
        flexDirection={['column', 'column', 'column', 'row']}
        flexWrap={['nowrap', 'nowrap', 'nowrap', 'wrap', 'wrap', 'nowrap']}
      >
        <FooterColumn width={['100%', '100%', '100%', '100%', '100%', '28%', '28%', '30%']}>
          <FooterColumnRow display="grid" mb={4}>
            <HeaderLink path={paths.about} label="About" {...footerTextProps} />
            <HeaderLink path={paths.terms} label="Terms of service" {...footerTextProps} />
            <HeaderLink
              externalLink={REACT_APP_FAQ_URL}
              label="Help center"
              {...footerTextProps}
              linkStyles={{
                display: ['none', 'none', 'none', 'inline-block', 'inline-block', 'none'],
              }}
            />
          </FooterColumnRow>
          <FooterColumnRow display="grid" mb={4}>
            <HeaderLink
              label="Sharing guide"
              onClickCallback={() => window.open('/assets/sharing-guide.pdf')}
              {...footerTextProps}
            />

            <HeaderLink path={paths.privacy} label="Privacy policy" {...footerTextProps} />
            <HeaderLink
              externalLink="https://angel.co/vital-card/jobs"
              label="Careers"
              {...footerTextProps}
              linkStyles={{
                display: ['none', 'none', 'none', 'inline-block', 'inline-block', 'none'],
              }}
            />
          </FooterColumnRow>
          <FooterColumnRow
            mb={[6, 6, 6, 6, 6, 0]}
            display={['grid', 'grid', 'grid', 'none', 'none', 'grid']}
          >
            <HeaderLink
              externalLink={REACT_APP_FAQ_URL}
              label="Help center"
              {...footerTextProps}
              linkStyles={{
                display: [
                  'inline-block',
                  'inline-block',
                  'inline-block',
                  'none',
                  'none',
                  'inline-block',
                ],
              }}
            />
            <HeaderLink
              externalLink="https://angel.co/vital-card/jobs"
              label="Careers"
              {...footerTextProps}
              linkStyles={{
                display: [
                  'inline-block',
                  'inline-block',
                  'inline-block',
                  'none',
                  'none',
                  'inline-block',
                ],
              }}
            />
          </FooterColumnRow>
        </FooterColumn>

        <FooterColumn width={['100%', '100%', '100%', '60%', '60%', '40%', '40%', '36%']}>
          <FooterColumnRow display={['grid', 'grid', 'grid', 'none', 'none', 'grid']}>
            {ContactLinks}
          </FooterColumnRow>
          <FooterColumnRowAlt display={['none', 'none', 'none', 'grid', 'grid', 'none']}>
            {ContactLinks}
          </FooterColumnRowAlt>
          <Box mt={[4, 4, 4, 0]} mb={0} display={['flex', 'flex', 'flex', 'none']}>
            {SocialIconsGroup}
          </Box>
          <Flex mt={[4, 4, 4, 6, 6, '52px']}>
            <Image src={EvolveLogo} width="21px" height="21px" />
            <Box ml={1}>
              <Text {...footerTextProps} fontSize={fontSizes[0]} maxWidth={284}>
                VITAL credit cards are issued by Evolve Bank &amp; Trust, Member FDIC. &copy; 2021
                VITAL Card, Inc
              </Text>
            </Box>
          </Flex>
        </FooterColumn>
        <FooterColumn
          width={['100%', '100%', '100%', '34%', '34%', '25%', '25%', '22%']}
          my={[0, 0, 0, 0, 0, 'auto']}
        >
          <Box mt={[4, 4, 4, 0]} mb={8} display={['none', 'none', 'none', 'flex']}>
            {SocialIconsGroup}
          </Box>
          <Text fontSize={12} fontFamily={fonts.secondary_book} color="#8B8B8B" mt={[4, 4, 4, 0]}>
            Copyright &copy; VITAL Card. All Rights Reserved.
          </Text>
        </FooterColumn>
      </Flex>
    </Flex>
  )
}

export default Footer
