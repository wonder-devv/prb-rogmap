import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import NotInterested from '../../../components/pages/NotInterested'
import EmailLanding from '../../../components/templates/EmailLanding'

jest.mock('../../../hooks/useTheme')

describe('NotInterested', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<NotInterested />);

    expect(wrapper.find(EmailLanding)).toHaveLength(1);
    expect(wrapper.find(EmailLanding).prop('title')).toEqual('Sorry to see you go.');
    expect(wrapper.find(EmailLanding).prop('description')).toEqual('Thank you for getting back to us. We’re sorry to see you go.');
    expect(wrapper.find(EmailLanding).prop('subText')).toEqual('Maybe someday, when the time is right, we’ll hear from you again.');
  });
})
