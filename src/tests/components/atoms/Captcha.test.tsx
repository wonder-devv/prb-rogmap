import { render } from '@testing-library/react'
import React from 'react'

import Captcha from '../../../components/atoms/Captcha'

describe('<Captcha />', () => {
  it('renders the Captcha', () => {
    const mockHandleChange = jest.fn(() => null)
    render(<Captcha handleChange={mockHandleChange} />)
  })
})
