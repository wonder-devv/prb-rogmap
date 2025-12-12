import React from 'react'
import { Flex } from '../elements'
import Icon from '../atoms/Icon'
import icons from '../icons'
import SubText from '../atoms/SubText'
import { styled } from '../../styles/settings/theme'
import { FacebookLogo, InstagramLogo, LinkedinLogo, TwitterLogo } from '../../images'
import { Image } from '../elements'
import Link from '../atoms/Link'
import { useTheme } from '../../hooks/useTheme'

const SocialIcons = styled(Flex)`
  justify-content: flex-start;
  align-items: center;

  img {
    margin-right: 16px;
  }
`

interface ApplicationFooterLinksProps {
  noLogo?: boolean
}

const ApplicationFooterLinks: React.FC<ApplicationFooterLinksProps> = ({ noLogo }) => {
  const { colors, fontSizes } = useTheme()
  return (
    <React.Fragment>
      {!noLogo ? (
        <Flex justifyContent="center" my={2}>
          <Icon icon={icons['ic_v_logo_with_background']} width={71} height={71} />
        </Flex>
      ) : null}
      <Flex justifyContent="center" mt={noLogo ? 10 : 0}>
        <SubText maxWidth={285} mb={4} fontSize={[fontSizes[2]]} color={colors.black}>
          VITAL is powered by its community. Connect with us.
        </SubText>
      </Flex>
      <Flex
        width="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection={['column', 'column', 'column', 'column', 'column', 'column', 'row']}
      >
        <SocialIcons>
          <Link externalLink="https://www.facebook.com/vitalcreditcard">
            <Image src={FacebookLogo} width="42px" height="42px" />
          </Link>

          <Link externalLink="https://twitter.com/vitalcreditcard">
            <Image src={TwitterLogo} width="42px" height="42px" />
          </Link>

          <Link externalLink="https://www.instagram.com/vitalcreditcard">
            <Image src={InstagramLogo} width="42px" height="42px" />
          </Link>

          <Link externalLink="https://www.linkedin.com/company/vitalcard">
            <Image src={LinkedinLogo} width="42px" height="42px" />
          </Link>
        </SocialIcons>
      </Flex>
    </React.Fragment>
  )
}

export default ApplicationFooterLinks
