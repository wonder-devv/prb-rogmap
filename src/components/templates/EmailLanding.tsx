import React from 'react'
import { Flex } from '../elements'
import Header from '../organisms/EmailLanding/Header'
import Footer from '../organisms/EmailLanding/Footer'
import MainSection from '../organisms/EmailLanding/MainSection'
import { EmailLandingTypes } from '../../types/emailTemplate'

const EmailLanding: React.FC<EmailLandingTypes> = ({ title, description, subText }) => {
  return (
    <Flex justifyContent="center">
      <Flex
        minWidth={['100%', '100%', '100%', '100%', '1400px']}
        alignItems="center"
        flexDirection="column"
      >
        <Header />
        <MainSection title={title} description={description} subText={subText} />
        <Footer />
      </Flex>
    </Flex>
  )
}

export default EmailLanding
