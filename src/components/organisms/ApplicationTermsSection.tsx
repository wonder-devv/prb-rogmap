import React from 'react'

import { Box, Flex, Text } from '../elements'
import InformationAndTermsScrollBox from './InformationAndTermsScrollBox'
import LineItem from '../atoms/LineItem'
import TextCTA from '../atoms/TextCTA'
import { useTheme } from '../../hooks/useTheme'
import AnimatedSection from './AnimatedSection'
import { SetState } from '../../types/aliases'

interface IApplicationTermsSectionProps {
  acceptedCardAgreement: boolean
  showAgreement: boolean
  setShowAgreement: SetState<boolean>
}

const ApplicationTermsSection: React.FC<IApplicationTermsSectionProps> = ({
  acceptedCardAgreement,
  showAgreement,
  setShowAgreement,
}) => {
  const { colors, fonts, fontSizes } = useTheme()

  const handleRatesAndTermsClick = () => {
    setShowAgreement(true)
  }

  const blackTextBlock = (text: string, flex: number | number[] = 1) => (
    <Text
      color="black"
      flex={flex}
      fontSize={fontSizes[2]}
      fontFamily={fonts.secondary_book}
      fontWeight={400}
    >
      {text}
    </Text>
  )
  const paragraphTextBlock = (text: string) => (
    <Text flex={1}>
      <span style={{ fontSize: fontSizes[2], color: colors.black }}>{text}</span>
    </Text>
  )
  const multipartTextBlock = (text: any) => (
    <Text flex={1}>
      <span style={{ fontSize: fontSizes[2], color: colors.black }}>{text}</span>
    </Text>
  )
  return (
    <React.Fragment>
      <AnimatedSection open={!acceptedCardAgreement} baseDuration={0.6}>
        <Flex
          key="terms_section"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Flex
            flexDirection={['column', 'column', 'row']}
            justifyContent="space-between"
            width="100%"
            maxWidth="785px"
            mb={8}
          >
            <Flex mb={[2, 2, 6]} flexDirection="column" flex={0.5}>
              {blackTextBlock('Annual percentage rate')}
              {blackTextBlock('(APR) for purchases')}
            </Flex>
            {multipartTextBlock(
              <React.Fragment>
                <span
                  style={{
                    fontFamily: fonts.secondary_book,
                    fontWeight: 400,
                    fontSize: fontSizes[3],
                    color: 'black',
                  }}
                >
                  10.99%{' '}
                </span>
                to
                <span
                  style={{
                    fontFamily: fonts.secondary_book,
                    fontWeight: 400,
                    fontSize: fontSizes[3],
                    color: 'black',
                  }}
                >
                  {' '}
                  21.99%{' '}
                </span>
                when you open your account, based on your creditworthiness.
              </React.Fragment>,
            )}
          </Flex>
          <Flex
            flexDirection={['column', 'column', 'row']}
            justifyContent="space-between"
            width="100%"
            maxWidth="785px"
            mb={8}
          >
            <Flex mb={[2, 2, 6]} flexDirection="column" flex={0.5}>
              {blackTextBlock('How to avoid paying')}
              {blackTextBlock('interest on purchases')}
            </Flex>
            {paragraphTextBlock(
              'Your due date is at least 28 days after the close of each billing cycle. We will not charge you any interest on purchases if you pay your entire balance (adjusted for any financing plan) by the due date each month.',
            )}
          </Flex>
          <Flex flexDirection="column" mb={[6, 6, 3]} width="100%" maxWidth="785px">
            <LineItem hasBorderTop>
              {blackTextBlock('Annual fee', [1, 1, 0.5])}
              {blackTextBlock('None', [0.35, 0.35, 1])}
            </LineItem>
            <LineItem>
              {blackTextBlock('Transaction fees', [1, 1, 0.5])}
              {blackTextBlock('None', [0.35, 0.35, 1])}
            </LineItem>
          </Flex>
          <TextCTA onClick={handleRatesAndTermsClick}>Rates and terms</TextCTA>
          <InformationAndTermsScrollBox visible={showAgreement} />
        </Flex>
      </AnimatedSection>
    </React.Fragment>
  )
}

export default ApplicationTermsSection
