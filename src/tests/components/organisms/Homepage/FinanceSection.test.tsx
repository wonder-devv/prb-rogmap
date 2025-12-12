import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import FinanceSection from '../../../../components/organisms/Homepage/FinanceSection'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'
import HomepageSectionHeader from '../../../../components/atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../../../components/atoms/Homepage/HomepageSectionSummary'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('FinanceSection', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
    (useCheckMobileScreen as jest.Mock).mockReturnValue(false);
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <FinanceSection />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(HomepageSectionHeader)).toHaveLength(1);
    expect(wrapper.find(HomepageSectionSummary)).toHaveLength(1);
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(4);
    expect(wrapper.find(HomepageSectionSummary).prop('linkUrl')).toEqual('https://vitalusers.vitalcard.com/en/collections/3186555-managing-your-vital-account');
    expect(wrapper.find(HomepageSectionSummary).prop('linkText')).toEqual('Learn more about finance tracking');
  });
})
