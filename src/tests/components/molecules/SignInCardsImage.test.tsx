import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import SignInCardsImage from '../../../components/molecules/SignInCardsImage'
import Icon from '../../../components/atoms/Icon';
import { Text, Box, Image } from '../../../components/elements';
import PositionRelativeWrapper from '../../../components/atoms/PositionRelativeWrapper'

jest.mock('../../../hooks/useTheme')

describe('SignInCardsImage', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <SignInCardsImage />
    );

    expect(wrapper.find(PositionRelativeWrapper)).toHaveLength(1);

    expect(wrapper.find(Box)).toHaveLength(6);
    expect(wrapper.find(Text)).toHaveLength(0);
    expect(wrapper.find(Image)).toHaveLength(2);
    expect(wrapper.find(Icon)).toHaveLength(4);
  });
})
