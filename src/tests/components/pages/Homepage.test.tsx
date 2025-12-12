import React from 'react';
import { shallow } from 'enzyme';
import LandingPage from '../../../components/pages/Homepage'
import { useTheme } from '../../../hooks/useTheme'
import TopSection from '../../../components/organisms/Homepage/TopSection'
import CalculatorSection from '../../../components/organisms/Homepage/CalculatorSection'
import CreditSection from '../../../components/organisms/Homepage/CreditSection'
import CashbackSection from '../../../components/organisms/Homepage/CashbackSection'
import FinanceSection from '../../../components/organisms/Homepage/FinanceSection'
import DigitalAccess from '../../../components/organisms/Homepage/DigitalAccess'
import MetalCardSection from '../../../components/organisms/Homepage/MetalCardSection'
import WorldEliteSection from '../../../components/organisms/Homepage/WorldEliteSection'
import { BrowserRouter as Router } from 'react-router-dom'

jest.mock('../../../hooks/useTheme')

describe('Homepage', () => {
  const history: any = {};
  const location: any= {};
  const match: any = {};

  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render Homepage', () => {
    const wrapper = shallow(
      <Router>
        <LandingPage isOutOfBounds={true} history={history} location={location} match={match} />
      </Router>
    );

    expect(wrapper.find(TopSection)).toBeTruthy();
    expect(wrapper.find(CalculatorSection)).toBeTruthy();
    expect(wrapper.find(CreditSection)).toBeTruthy();
    expect(wrapper.find(CashbackSection)).toBeTruthy();
    expect(wrapper.find(FinanceSection)).toBeTruthy();
    expect(wrapper.find(DigitalAccess)).toBeTruthy();
    expect(wrapper.find(MetalCardSection)).toBeTruthy();
    expect(wrapper.find(WorldEliteSection)).toBeTruthy();
  })
})
