import React from 'react';
import { shallow } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import FooterText from '../../../../components/molecules/EmailLanding/FooterText'
import { Text } from '../../../../components/elements'

jest.mock('../../../../hooks/useTheme')

describe('FooterText', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = shallow(<FooterText>Hello</FooterText>);

    expect(wrapper.find(Text)).toHaveLength(1);
    expect(wrapper.find(Text).prop('textAlign')).toEqual('center');
    expect(wrapper.find(Text).prop('fontWeight')).toEqual(400);
    expect(wrapper.find(Text).prop('fontSize')).toEqual('10px');
    expect(wrapper.find(Text).prop('lineHeight')).toEqual('12px');
  });
})
