import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import CashForever from '../../../components/pages/CashForever'
import LandingPage from '../../../components/templates/LandingPage'

jest.mock('../../../hooks/useTheme')

describe('CashForever', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<CashForever />);

    const metaData = {
      title: ['Invite Friends,', 'Earn Cash Forever'],
      description: 'Share success with friends. Earn rewards for life.',
      summary: [
        'VITAL is the credit card that rewards you for responsible spending. You can earn cash rewards for inviting your friends to try VITAL. When friends get approved for VITAL, you build points and earn cash. There’s no expiry date on the program. Which means you can earn forever.',
        'VITAL Card pays cardholders for sharing and spending responsibly. With VITAL, you can earn rewards and perks for growing your credit score and improving your credit health.',
        'VITAL gives you all the tools you need to grow your credit, track you spending, and even schedule bill payments to match you income flows.',
      ],
    }

    expect(wrapper.find(LandingPage)).toHaveLength(1);
    expect(wrapper.find(LandingPage).prop('title')).toEqual(metaData.title);
    expect(wrapper.find(LandingPage).prop('description')).toEqual(metaData.description);
    expect(wrapper.find(LandingPage).prop('summary')).toEqual(metaData.summary);
  });
})
