import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import HomepageContent from '../../../../components/molecules/Homepage/HomepageContent'
import '../../../../components/atoms/SlideInAnimationWrapper'
import SlideInAnimationWrapper from '../../../../components/atoms/SlideInAnimationWrapper'

jest.mock('../../../../hooks/useTheme')

describe('HomepageContent', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <HomepageContent
        gradientText="1.5% Cash back"
        nonGradientText="on all purchases"
        summaryText={[
          'Get even more with referrals. Unlock 2% or 3% cash back on a recurring basis with 5 or 10 approved signups during the rewards period. The clock resets every 3 months.',
        ]}
        linkText="Learn more about cash back"
        linkUrl="https://vitalusers.vitalcard.com/en/articles/5687444-understanding-vital-rewards-and-vital-cash"
        animate={false}
      />
    );

    expect(wrapper.props().gradientText).toEqual("1.5% Cash back");
    expect(wrapper.props().nonGradientText).toEqual("on all purchases");
    expect(wrapper.props().summaryText).toHaveLength(1)
    expect(wrapper.props().linkText).toEqual("Learn more about cash back");
    expect(wrapper.props().linkUrl).toEqual("https://vitalusers.vitalcard.com/en/articles/5687444-understanding-vital-rewards-and-vital-cash");
    expect(wrapper.props().animate).toEqual(false);

    wrapper.setProps({ animate: true });
    expect(wrapper.props().animate).toEqual(true);


    expect(wrapper.find(SlideInAnimationWrapper)).toHaveLength(2);
    expect(wrapper.find(SlideInAnimationWrapper).at(0).prop('animate')).toEqual(true);
  });
})
