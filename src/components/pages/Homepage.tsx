import { RouteComponentProps } from 'react-router-dom'
import React, { useEffect } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'

import { scrollToTop } from '../../utils/helpers'

import OutOfBoundsModal from './OutOfBoundsModal'
import TopSection from '../organisms/Homepage/TopSection'
import CalculatorSection from '../organisms/Homepage/CalculatorSection'
import CreditSection from '../organisms/Homepage/CreditSection'
import CashbackSection from '../organisms/Homepage/CashbackSection'
import FinanceSection from '../organisms/Homepage/FinanceSection'
import DigitalAccess from '../organisms/Homepage/DigitalAccess'
import MetalCardSection from '../organisms/Homepage/MetalCardSection'
import WorldEliteSection from '../organisms/Homepage/WorldEliteSection'

interface ILandingPageProps extends RouteComponentProps {
  isOutOfBounds?: boolean
}

const LandingPage: React.FC<ILandingPageProps> = ({ isOutOfBounds }) => {
  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <div className="w-full overflow-x-hidden">
      <ParallaxProvider>
        {isOutOfBounds && <OutOfBoundsModal />}
        <TopSection />
        <CalculatorSection />
        <CreditSection />
        <CashbackSection />
        <FinanceSection />
        <DigitalAccess />
        <MetalCardSection />
        <WorldEliteSection />
      </ParallaxProvider>
    </div>
  )
}

export default LandingPage
