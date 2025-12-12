import { Helmet } from 'react-helmet'
import React, { Fragment } from 'react'

import { Box, Text } from '../elements'
import { paths } from '../../utils/Routes'
import { useTheme } from '../../hooks/useTheme'

import Anchor from '../atoms/Anchor'
import Link from '../atoms/Link'
import StaticContentHeader from '../atoms/StaticContentHeader'
import StaticContentWrapper from '../atoms/StaticContentWrapper'

const PrivacyPolicy: React.FC = () => {
  const { colors, fontSizes } = useTheme()
  return (
    <Fragment>
      <Helmet>
        <title>Privacy Policy - VITAL Card</title>
        <meta name="title" content="Privacy Policy - VITAL Card" />
        <meta
          name="description"
          content="This privacy policy (“Policy”) describes how VITAL Card and its related companies (“Company”, “us”, “our”, and “we”) collect, use and share personal information of consumer users of this website, www.vitalcard.com (the “Site”)."
        />
      </Helmet>

      <StaticContentWrapper>
        <StaticContentHeader>Privacy Policy</StaticContentHeader>

        <Box mb={[3, 3, 4, 6]} mx="auto">
          <Text>
            <p>
              This privacy policy (“Policy”) describes how VITAL Card and its related companies
              (“Company”, “us”, “our”, and “we”) collect, use and share personal information of
              consumer users of this website, www.vitalcard.com (the “Site”). By accessing this Site
              or interacting with Company through other websites or social media, you acknowledge
              and agree to be bound by this Policy. This Policy must be read in conjunction with our{' '}
              <Link path={paths.terms} padding={0} color={colors.babyBlue} fontSize={fontSizes[1]}>
                Terms of Use
              </Link>
              , and the provisions of such terms are incorporated herein.
            </p>
          </Text>
          <Text>
            <h4>WHAT WE COLLECT</h4>
          </Text>
          <Text>
            <p>
              We receive information about you in a variety of ways. Information You Give Us. We
              collect your name, postal address, email address, phone number, username, password as
              well as other information you directly and voluntarily provide us on our Site.
              Information We Get From Others. We may get information about you from other sources.
              We may add this to information we get from this Site. Information Automatically
              Collected. We automatically log information about you and your computer. For example,
              when visiting our Site, we log your computer operating system type, browser type,
              browser language, the website you visited before browsing to our Site, pages you
              viewed, how long you spent on a page, access times and information about your use of
              and actions on our Site. Cookies. We may log information using “cookies.” Cookies are
              small data files stored on your hard drive by a website. We may use both session
              Cookies (which expire once you close your web browser) and persistent Cookies (which
              stay on your computer until you delete them) to provide you with a more personal and
              interactive experience on our Site. This type of information is collected to make the
              Site more useful to you and to tailor the experience with us to meet your special
              interests and needs.
            </p>
          </Text>
          <Text>
            <h4>USE OF PERSONAL INFORMATION</h4>
          </Text>
          <Text>
            <p>
              We use your personal information to operate, maintain, and improve our sites,
              products, and services. We use your personal information to respond to comments and
              questions and provide customer service. We use your personal information to send
              information including confirmations, invoices, technical notices, updates, security
              alerts, and support and administrative messages. We use your personal information to
              communicate about promotions, upcoming events, and other news about products and
              services offered by us and our selected partners. We use your personal information to
              link or combine user information with other personal information. We use your personal
              information to protect, investigate, and deter against fraudulent, unauthorized, or
              illegal activity. We use your personal information to provide and deliver products and
              services customers request.
            </p>
          </Text>
          <Text>
            <h4>SHARING OF PERSONAL INFORMATION</h4>
          </Text>
          <Text>
            <p>
              We may share personal information with your consent. For example, you may let us share
              personal information with others for their own marketing uses. Those uses will be
              subject to their privacy policies. We may share personal information when we do a
              business deal, or negotiate a business deal, involving the sale or transfer of all or
              a part of our business or assets. These deals can include any merger, financing,
              acquisition, or bankruptcy transaction or proceeding. We may share personal
              information for legal, protection, and safety purposes. We may share information to
              comply with laws. We may share information to respond to lawful requests and legal
              processes. We may share information to protect the rights and property of VITAL Card,
              our agents, customers, and others. This includes enforcing our agreements, policies,
              and terms of use. We may share information in an emergency. This includes protecting
              the safety of our employees and agents, our customers, or any person. We may share
              information with those who need it to do work for us, i.e. our service providers,
              affiliates, employees, agents or business partners. We may also share aggregated
              and/or anonymized data with others for their own uses.
            </p>
          </Text>
          <Text>
            <h4>PROTECTING YOUR INFORMATION</h4>
          </Text>
          <Text>
            <p>
              We adopt appropriate data collection, storage and processing practices and security
              measures to protect against unauthorized access, alteration, disclosure or destruction
              of your personal information, username, password, transaction information and data
              stored on our Site.
            </p>
          </Text>
          <Text>
            <h4>THIRD PARTY WEBSITES</h4>
          </Text>
          <Text>
            <p>
              You may find advertising or other content on our Site that link to the Websites and
              services of our partners, suppliers, advertisers, sponsors, licensors and other third
              parties. We do not control the content or links that appear on these Websites and are
              not responsible for the practices employed by Websites linked to or from our Website.
              In addition, these Websites or services, including their content and links, may be
              constantly changing. These Websites and services may have their own privacy policies
              and customer service policies. Browsing and interaction on any other Website,
              including Websites which have a link to our Site, is subject to that Website’s own
              terms and policies.
            </p>
          </Text>
          <Text>
            <h4>INFORMATION CHOICES AND CHANGES</h4>
          </Text>
          <Text>
            <p>
              Our marketing emails tell you how to “opt-out.” If you opt out, we may still send you
              non-marketing emails. Non-marketing emails include emails about your accounts and our
              business dealings with you.
            </p>
          </Text>
          <Text>
            <p>
              You may send requests about personal information to our Contact Information below. You
              can request to change contact choices, opt-out of our sharing with others, and update
              your personal information.
            </p>
          </Text>
          <Text>
            <p>
              You can typically remove and reject cookies from our Site with your browser settings.
              Many browsers are set to accept cookies until you change your settings. If you remove
              or reject our cookies, it could affect how our Site works for you.
            </p>
          </Text>
          <Text>
            <h4>MINORS</h4>
          </Text>
          <Text>
            <p>
              You must be at least 18 years old to have our permission to use this Site. Our Policy
              is that we do not knowingly collect, use or disclose personal information about minor
              visitors. Our Site is intended for adults and it is not directed to children. If you
              are a parent or legal guaradian and believe that we may have collected information
              from a minor, please contact us at:&nbsp;
              <Anchor href="mailto:support@vitalcard.com" color="black" style={{ fontSize: '1em' }}>
                support@vitalcard.com
              </Anchor>
            </p>
          </Text>
          <Text>
            <h4>CHANGES TO THIS PRIVACY POLICY</h4>
          </Text>
          <Text>
            <p>
              We reserve the right to change this Policy from time to time. If we make any changes,
              we will place a notice on our Site and update the information on this page and change
              the Last Updated date above.
            </p>
          </Text>
          <Text>
            <h4>YOUR ACCEPTANCE OF THESE TERMS</h4>
          </Text>
          <Text>
            <p>
              By using this Site, you signify your acceptance of this Policy and terms of use. If
              you do not agree to this Policy, please do not use our Site. Your continued use of the
              Site following the posting of changes to this Policy will be deemed your acceptance of
              those changes.
            </p>
          </Text>
          <Text>
            <h4>CONTACT INFORMATION</h4>
          </Text>
          <Text>
            <p>
              We welcome your comments or questions about this Policy. You may also contact us
              at:&nbsp;
              <Anchor href="mailto:support@vitalcard.com" color="black" style={{ fontSize: '1em' }}>
                support@vitalcard.com
              </Anchor>
            </p>
          </Text>
        </Box>
      </StaticContentWrapper>
    </Fragment>
  )
}

export default PrivacyPolicy
