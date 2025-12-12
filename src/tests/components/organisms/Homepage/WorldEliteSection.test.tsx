import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import WorldEliteSection from '../../../../components/organisms/Homepage/WorldEliteSection'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'
import HomepageSectionHeader from '../../../../components/atoms/Homepage/HomepageSectionHeader'
import GradientText from '../../../../components/atoms/GradientText'
import HomepageHeaderText from '../../../../components/atoms/Homepage/HomepageHeaderText'
import Icon from '../../../../components/atoms/Icon';

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('WorldEliteSection', () => {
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
      <WorldEliteSection />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(GradientText).text()).toEqual('Access MasterCard World Elite');
    expect(wrapper.find(HomepageHeaderText).at(0).text()).toEqual('VITAL Card gives YOU access to the highest tier of');
    expect(wrapper.find(HomepageHeaderText).at(1).text()).toEqual('MasterCard’s World Card services:');
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(3);
    expect(wrapper.find(Icon)).toHaveLength(6);
  });
})
