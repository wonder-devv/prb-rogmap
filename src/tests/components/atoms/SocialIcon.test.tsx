import { mount } from 'enzyme'
import SocialIcon from '../../../components/atoms/SocialIcon'
import { useTheme } from '../../../hooks/useTheme'
import React from 'react'
import { FacebookLogo } from '../../../images'

jest.mock('../../../hooks/useTheme')

describe('SocialIcon', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
      fonts: { secondary: 'Roboto' },
      fontSizes: [10, 12, 14, 16, 18, 20]
    });
  })

  it('check props', () => {
    const wrapper = mount(
      <SocialIcon url="https://www.facebook.com/vitalcreditcard" icon={FacebookLogo} />
    )

    expect(wrapper.props().url).toEqual('https://www.facebook.com/vitalcreditcard');
    expect(wrapper.props().icon).toEqual(FacebookLogo);
  })
})
