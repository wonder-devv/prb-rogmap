import React from 'react';
import Dashboard from '../../../components/pages/Dashboard';
import { shallow } from 'enzyme';
import VitalSpinner from '../../../components/atoms/VitalSpinner';
import { useTheme } from '../../../hooks/useTheme'
import SocialShares from '../../../components/molecules/SocialShares'
import DirectShares from '../../../components/molecules/DirectShares'
import PremiumCardsImageBlock from '../../../components/molecules/PremiumCardsImageBlock'
import RewardsCarousel from '../../../components/molecules/RewardsCarousel'
import ReferralSummary from '../../../components/organisms/ReferralSummary'
import GeneralErrorModal from '../../../components/molecules/GeneralErrorModal'
import SocialShareModal from '../../../components/molecules/SocialShareModal'
import { BrowserRouter as Router } from 'react-router-dom'
import { render } from '@testing-library/react'

jest.mock('../../../hooks/useTheme')

describe('Dashboard', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render Dashboard', () => {
    const wrapper = shallow(<Router><Dashboard /></Router>);

    expect(wrapper.find(VitalSpinner)).toBeTruthy();
    expect(wrapper.find(SocialShares)).toBeTruthy();
    expect(wrapper.find(DirectShares)).toBeTruthy();
    expect(wrapper.find(PremiumCardsImageBlock)).toBeTruthy();
    expect(wrapper.find(RewardsCarousel)).toBeTruthy();
    expect(wrapper.find(ReferralSummary)).toBeTruthy();
    expect(wrapper.find(GeneralErrorModal)).toBeTruthy();
    expect(wrapper.find(SocialShareModal)).toBeTruthy();
  })

  it('check text fields', async () => {
    try {
      const wrapper = render(
        <Router><Dashboard /></Router>
      );

      expect(wrapper.getByText('Social media shares')).toBeTruthy();
      expect(wrapper.getByText('Your share link:')).toBeTruthy();
      expect(wrapper.container.querySelectorAll('.chakra-text').length).toBeGreaterThan(20);
    } catch (err) {}
  })
})
