import { mount } from 'enzyme'
import StaticContentWrapper from '../../../components/atoms/StaticContentWrapper'
import { useTheme } from '../../../hooks/useTheme'
import React from 'react'
import { Flex, Text } from '../../../components/elements'

jest.mock('../../../hooks/useTheme')

describe('StaticContentWrapper', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
      fonts: { secondary: 'Roboto' },
      fontSizes: [10, 12, 14, 16, 18, 20]
    });
  })

  it('check props', () => {
    const wrapper = mount(
      <StaticContentWrapper>
        <Text>
          Our mission
        </Text>
      </StaticContentWrapper>
    )

    expect(wrapper.text()).toContain('Our mission');
    expect(wrapper.find(Flex).prop('maxWidth')).toEqual('905px');
  })
})
