import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import CashbackSection from '../../../../components/organisms/Homepage/CashbackSection'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'
import HomepageContent from '../../../../components/molecules/Homepage/HomepageContent'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('CashbackSection', () => {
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
      <CashbackSection />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(HomepageContent)).toHaveLength(1);
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(3);
    expect(wrapper.find(HomepageContent).prop('gradientText')).toEqual('1.5% Cash back');
    expect(wrapper.find(HomepageContent).prop('nonGradientText')).toEqual('on all purchases');
    expect(wrapper.find(HomepageContent).prop('linkText')).toEqual('Learn more about cash back');
  });
})
