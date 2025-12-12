import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import { Flex, Text } from '../elements'
import { useTheme } from '../../hooks/useTheme'

interface ITextBlock {
  title?: string
  description?: string
  mt?: number | Array<number>
}

const TextBlock: React.FC<ITextBlock> = ({ title, description, mt }) => {
  const { fonts, colors } = useTheme()
  return (
    <Flex mt={mt || 6} flexDirection="column">
      <Text
        fontSize={4}
        fontWeight={400}
        lineHeight="30px"
        fontFamily={fonts.secondary}
        textAlign="center"
        color={colors.fontPrimary}
      >
        {title}
      </Text>
      <Text
        fontSize={2}
        mt={2}
        lineHeight="25px"
        fontFamily={fonts.secondary}
        color={colors.fontPrimary}
      >
        {description}
      </Text>
    </Flex>
  )
}

const CookiePolicy: React.FC = () => {
  const { fonts, colors } = useTheme()
  return (
    <Fragment>
      <Helmet>
        <title>Privacy Policy - VITAL Card</title>
        <meta name="title" content="Cookie Policy - VITAL Card" />
        <meta
          name="description"
          content="Cookies are small text files that can be used by websites to make a user's experience more
          efficient."
        />
      </Helmet>
      <Flex
        maxWidth="800px"
        alignSelf="center"
        flexDirection="column"
        my={[4, 4, 4, 6]}
        px={[6, 6, 6, 6, 0]}
      >
        <Text fontSize={6} textAlign="center" color={colors.fontPrimary}>
          Cookie policy
        </Text>
        <Text
          mt={6}
          fontFamily={fonts.secondary}
          fontWeight={400}
          fontSize={3}
          color={colors.fontPrimary}
          lineHeight="125%"
        >
          Cookies are small text files that can be used by websites to make a user's experience more
          efficient. The law states that we can store cookies on your device if they are strictly
          necessary for the operation of this site. For all other types of cookies we need your
          permission.
          <br />
          <br />
          This site uses different types of cookies. Some cookies are placed by third party services
          that appear on our pages.You can at any time change or withdraw your consent from the
          Cookie Declaration on our website.
          <br />
          <br />
          Learn more about who we are, how you can contact us and how we process personal data in
          our Privacy policy. Please state your consent ID and date when you contact us regarding
          your consent.
        </Text>
        <TextBlock
          mt={8}
          title="Necessary"
          description="Necessary cookies help make a website usable by enabling basic functions like page
            navigation and access to secure areas of the website. The website cannot function
            properly without these cookies."
        />
        <TextBlock
          mt={8}
          title="Preferences"
          description="Preference cookies enable a website to remember information that changes the way the 
          website behaves or looks, like your preferred language or the region that you are in."
        />
        <TextBlock
          mt={8}
          title="Statistics"
          description="Statistic cookies help website owners to understand how visitors interact with websites 
          by collecting and reporting information anonymously."
        />
        <TextBlock
          mt={8}
          title="Marketing"
          description="Marketing cookies are used to track visitors across websites. The intention is to display 
          ads that are relevant and engaging for the individual user and thereby more valuable for publishers and third party advertisers."
        />
        <TextBlock
          mt={8}
          title="Unclassified"
          description="Unclassified cookies are cookies that we are in the process of classifying, together with the providers of individual cookies."
        />
      </Flex>
    </Fragment>
  )
}

export default CookiePolicy
