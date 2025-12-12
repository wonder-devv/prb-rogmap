import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import DigitalAccess from '../../../../components/organisms/Homepage/DigitalAccess'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'
import HomepageContent from '../../../../components/molecules/Homepage/HomepageContent'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('DigitalAccess', () => {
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
      <DigitalAccess />
    );

    expect(wrapper.find(HomepageSectionWrapper)).toHaveLength(1);
    expect(wrapper.find(HomepageContent)).toHaveLength(1);
    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(3);
    expect(wrapper.find(HomepageContent).prop('gradientText')).toEqual('Easy digital access');
    expect(wrapper.find(HomepageContent).prop('nonGradientText')).toEqual('Fully customized experience');
    expect(wrapper.find(HomepageContent).prop('linkText')).toEqual('Learn more about our digital tools');
  });
})
