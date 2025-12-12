import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import CookiePolicy from '../../../components/pages/CookiePolicy'
import { Flex, Text } from '../../../components/elements'

jest.mock('../../../hooks/useTheme')

describe('CashForever', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<CookiePolicy />);

    expect(wrapper.find(Flex)).toHaveLength(1);
    expect(wrapper.find(Text)).toHaveLength(2);
  });
})
