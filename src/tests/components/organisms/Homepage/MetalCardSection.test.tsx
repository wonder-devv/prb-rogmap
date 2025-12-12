import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import MetalCardSection from '../../../../components/organisms/Homepage/MetalCardSection'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'
import HomepageSectionHeader from '../../../../components/atoms/Homepage/HomepageSectionHeader'
import GradientText from '../../../../components/atoms/GradientText'
import HomepageHeaderText from '../../../../components/atoms/Homepage/HomepageHeaderText'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('MetalCardSection', () => {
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
      <MetalCardSection />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(HomepageSectionHeader)).toHaveLength(0);
    expect(wrapper.find(GradientText).text()).toEqual('bold metal style');
    expect(wrapper.find(HomepageHeaderText).at(0).text()).toEqual('VITAL makes a statement in your wallet');
    expect(wrapper.find(HomepageHeaderText).at(1).text()).toEqual('with a sleek metal card design');
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(3);
  });
})
