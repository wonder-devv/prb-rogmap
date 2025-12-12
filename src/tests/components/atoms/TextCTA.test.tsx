import { mount } from 'enzyme'
import TextCTA from '../../../components/atoms/TextCTA'
import { useTheme } from '../../../hooks/useTheme'

import Icon from '../../../components/atoms/Icon'

jest.mock('../../../hooks/useTheme')

describe('TextCTA', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
      fonts: { secondary: 'Roboto' },
      fontSizes: [10, 12, 14, 16, 18, 20]
    });
  })

  it('check props', () => {
    const handleClick = jest.fn();

    const wrapper = mount(
      <TextCTA onClick={handleClick}>
        test
      </TextCTA>
    )

    expect(wrapper.find(Icon)).toHaveLength(1);
    expect(wrapper.props().onClick).toEqual(handleClick);
  })
})
