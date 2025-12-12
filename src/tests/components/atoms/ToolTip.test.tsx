import { mount, render } from 'enzyme'
import Tooltip from '../../../components/atoms/ToolTip'
import { useTheme } from '../../../hooks/useTheme'
import ReactTooltip from 'react-tooltip'

jest.mock('../../../hooks/useTheme')

describe('Tooltip', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { lightGrey: '#000000', fontTertiary: '#000000' },
    });
  })

  it('check props', () => {
    const wrapper = mount(
      <Tooltip label="your rank" message="Your position on the leaderboard" />
    )

    expect(wrapper.props().label).toEqual('your rank')
    expect(wrapper.props().message).toEqual('Your position on the leaderboard')
  })

  it('render tooltip', () => {
    const wrapper = render(
      <Tooltip label="your rank" message="Your position on the leaderboard" />
    )

    expect(wrapper.find(ReactTooltip)).toBeTruthy();
    expect(wrapper.text()).toContain('Your position on the leaderboard');
  })
})
