import { render } from '@testing-library/react'
import React from 'react'

import { HomepageCashbackMobile } from '../../../../images'
import HomepageMobileSectionImage from '../../../../components/atoms/Homepage/HomepageMobileSectionImage'

describe('<HomepageMobileSectionImage />', () => {
  it('renders the HomepageMobileSectionImage', () => {
    const { container } = render(<HomepageMobileSectionImage src={HomepageCashbackMobile} />)

    expect(container.querySelector('div')).toBeDefined();
    expect(container.querySelector('img')).toBeDefined();
    expect(container.querySelector('img')).toHaveAttribute('src', HomepageCashbackMobile);
  })
})
