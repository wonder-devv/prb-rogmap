import { render } from '@testing-library/react'
import React from 'react'

import { BlogPostAuthor, BlogPostAuthorFields, BlogPostData, BlogPostFields } from '../../../types/BlogInterfaces'
import BlogListItem from '../../../components/atoms/BlogListItem'

describe('<BlogListItem />', () => {
  it('renders the BlogListItem', () => {
    const mockPost: BlogPostData = {
      fields: {
        author: {
          fields: {
            name: 'Test Name',
          } as BlogPostAuthorFields,
        } as BlogPostAuthor,
        heroImage: {
          fields: {
            file: { url: '/' },
            description: 'Test Hero Image description',
          },
        },
        publishDate: '2022-03-01',
        description: 'Test description',
        slug: 'test-post',
        tags: ['div'],
        title: 'Test title'
      } as BlogPostFields,
      sys: {
        id: 1,
      },
    } as BlogPostData

    const { getByText, container } = render(<BlogListItem post={mockPost} />)

    expect(container.querySelector('.chakra-link')).toHaveAttribute('href', '/blogs/test-post')
    expect(container.querySelector('img')).toHaveAttribute('src', '/')
    expect(getByText('Test title')).toHaveClass('chakra-text')
  })
})
