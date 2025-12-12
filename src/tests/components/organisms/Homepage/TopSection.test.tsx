import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import TopSection from '../../../../components/organisms/Homepage/TopSection'
import { Flex, Image } from '../../../../components/elements'
import useCheckMobileScreen from '../../../../hooks/useCheckMobileScreen'
import GradientText from '../../../../components/atoms/GradientText'
import HomepageHeaderText from '../../../../components/atoms/Homepage/HomepageHeaderText'

jest.mock('../../../../hooks/useTheme')
jest.mock('../../../../hooks/useCheckMobileScreen')

describe('TopSection', () => {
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
      <TopSection />
    );

    expect(wrapper.find(Flex)).toHaveLength(5);
    expect(wrapper.find(Image)).toHaveLength(2);
    expect(wrapper.find(GradientText)).toHaveLength(1);
    expect(wrapper.find(GradientText).text()).toEqual('The credit card that pays you to');
    expect(wrapper.find(HomepageHeaderText)).toHaveLength(1);
    expect(wrapper.find(HomepageHeaderText).text()).toEqual('share and spend responsibly');
  });
})
