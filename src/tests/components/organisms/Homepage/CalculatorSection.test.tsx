import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import CalculatorSection from '../../../../components/organisms/Homepage/CalculatorSection'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageHeaderText from '../../../../components/atoms/Homepage/HomepageHeaderText'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import HomepageSectionHeader from '../../../../components/atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../../../components/atoms/Homepage/HomepageSectionSummary'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('CalculatorSection', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
    (useCheckMobileScreen as jest.Mock).mockReturnValue(true);
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <CalculatorSection />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(HomepageSectionHeader)).toHaveLength(1);
    expect(wrapper.find(HomepageSectionSummary)).toHaveLength(1);
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(2);
    expect(wrapper.find(HomepageSectionHeader).prop('gradientText')).toEqual('Invite Friends,');
    expect(wrapper.find(HomepageHeaderText)).toHaveLength(1);
    expect(wrapper.find(HomepageHeaderText).text()).toEqual('Earn Cash Forever');
  });
})
