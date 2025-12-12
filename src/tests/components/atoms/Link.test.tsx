import { render } from '@testing-library/react'
import React from 'react'

import Link from '../../../components/atoms/Link'
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('<Link />', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { secondary_book: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20]
    })
  })

  it('renders the Link', () => {
    const wrapper = render(
      <Link button={true} externalLink="mailto:support@vitalcard.com">
        Hello
      </Link>
    );

    expect(wrapper.container.querySelectorAll('button')).toHaveLength(1);
  })
})
