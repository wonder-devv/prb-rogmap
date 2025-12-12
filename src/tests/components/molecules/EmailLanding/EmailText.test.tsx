import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../../hooks/useTheme'
import EmailText from '../../../../components/molecules/EmailLanding/EmailText'
import { Text } from '../../../../components/elements'

jest.mock('../../../../hooks/useTheme')

describe('EmailText', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(<EmailText fontSize="20px" width="100%" lineHeight="28px" />);

    expect(wrapper.props().fontSize).toEqual("20px");
    expect(wrapper.props().width).toEqual("100%");
    expect(wrapper.props().lineHeight).toEqual("28px")

    wrapper.setProps({ fontSize: '40px' });
    expect(wrapper.props().fontSize).toEqual("40px");


    expect(wrapper.find(Text)).toHaveLength(1);
    expect(wrapper.find(Text).prop('fontWeight')).toEqual(400);
    expect(wrapper.find(Text).prop('lineHeight')).toEqual('28px');
  });
})
