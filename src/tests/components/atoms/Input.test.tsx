import { render } from '@testing-library/react'
import React from 'react'

import Input from '../../../components/atoms/Input'
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('<Input />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { darkBlue: '#210070', black: '#000000' },
    })
  })

  it('renders the Input', () => {
    const wrapper = render(
      <Input placeholder="Please input email" />
    );

    expect(wrapper.getByPlaceholderText('Please input email')).toBeTruthy();
  })
})
