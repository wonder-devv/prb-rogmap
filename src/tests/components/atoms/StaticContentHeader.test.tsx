import { mount } from 'enzyme'
import StaticContentHeader from '../../../components/atoms/StaticContentHeader'
import { useTheme } from '../../../hooks/useTheme'
import React from 'react'
import { Text } from '../../../components/elements'

jest.mock('../../../hooks/useTheme')

describe('StaticContentHeader', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
      fonts: { secondary: 'Roboto' },
      fontSizes: [10, 12, 14, 16, 18, 20]
    });
  })

  it('check props', () => {
    const wrapper = mount(
      <StaticContentHeader>
        <Text>
          Privacy Policy
        </Text>
      </StaticContentHeader>
    )

    expect(wrapper.text()).toContain('Privacy Policy');
    expect(wrapper.find('h3')).toHaveLength(1);
  })
})
