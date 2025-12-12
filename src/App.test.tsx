import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

describe('renders learn react link', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();

    window.UserInfo = {
      getInfo: () => {}
    };

    (window.scrollTo as jest.Mock).mockReturnValue(() => {})
  });

  it('renders app without crashing', () => {
    render(<App/>);
  })
})
