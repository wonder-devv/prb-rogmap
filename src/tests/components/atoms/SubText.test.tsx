import { mount } from 'enzyme'
import SubText from '../../../components/atoms/SubText'
import { useTheme } from '../../../hooks/useTheme'

import React from 'react'

jest.mock('../../../hooks/useTheme')

describe('SubText', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
      fonts: { secondary: 'Roboto' },
      fontSizes: [10, 12, 14, 16, 18, 20]
    });
  })

  it('check props', () => {
    const wrapper = mount(
      <SubText textAlign="right">Welcome to VITAL Card!</SubText>
    )

    expect(wrapper.text()).toContain('Welcome to VITAL Card!');
    expect(wrapper.props().textAlign).toEqual('right');
  })
})
