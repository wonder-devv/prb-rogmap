import React from 'react';
import { shallow } from 'enzyme';
import About from '../../../components/pages/About'
import { useTheme } from '../../../hooks/useTheme'
import StaticContentWrapper from '../../../components/atoms/StaticContentWrapper'
import FoundersBlock from '../../../components/molecules/FoundersBlock'
import { Flex, Text } from '../../../components/elements'
import { render } from '@testing-library/react'
import TeamMemberBlock from '../../../components/molecules/TeamMemberBlock'

jest.mock('../../../hooks/useTheme')

describe('About', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<About />);

    expect(wrapper.find(StaticContentWrapper)).toHaveLength(1);
    expect(wrapper.find(FoundersBlock)).toHaveLength(1);
    expect(wrapper.find(Flex)).toHaveLength(2);
    expect(wrapper.find(Text)).toHaveLength(4);
    expect(wrapper.find(TeamMemberBlock).at(0).prop('header')).toEqual('Chris Bridges');
  });

  it('check texts', () => {
    const wrapper = render(<About />);

    expect(wrapper.getByText('Our Mission')).toHaveClass('chakra-text');
    expect(wrapper.getByText('Chris Bridges')).toBeTruthy();
    expect(wrapper.getByText('Adam Spencer')).toBeTruthy();
    expect(wrapper.getByText('Joseph Cohen')).toBeTruthy();
    expect(wrapper.getByText('Andrew Jimenez')).toBeTruthy();
  })
})
