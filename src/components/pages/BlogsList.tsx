import React, { useEffect } from 'react'
import { useContentful } from 'react-contentful'
import { useHistory } from 'react-router'
import { Box } from '../elements'
import ContentContainer from '../atoms/ContentContainer'
import VitalSpinner from '../atoms/VitalSpinner'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'
import { ContentfulResponse } from '../../types/BlogInterfaces'
import BlogListItem from '../atoms/BlogListItem'
import { BlogListBox, BlogStyledFlex } from '../atoms/BlogPageComponents'

const BlogList: React.FC = () => {
  const history = useHistory()
  const [showSpinner, setShowSpinner] = useVitalSpinner(true, { withScroll: false })

  const { data, error, fetched, loading } = useContentful({
    contentType: 'blogPost',
  })

  useEffect(() => {
    setShowSpinner(loading)
  }, [loading])

  if (loading || !fetched) {
    return (
      <ContentContainer py={['52px', '76px']}>
        <VitalSpinner show={showSpinner} ease />
        {loading && <Box height="100vh" backgroundColor="white" />}
      </ContentContainer>
    )
  }

  if (error) {
    console.error(error)
    return null
  }

  if (!data || (data as ContentfulResponse)?.total < 1) {
    history.push('/')
    return null
  }
  const posts = (data as ContentfulResponse)?.items

  return (
    <ContentContainer>
      <VitalSpinner show={showSpinner} ease />
      {loading && <Box height="100vh" backgroundColor="white" />}
      <BlogStyledFlex>
        <BlogListBox>
          {posts?.map?.((post, index) => (
            <BlogListItem key={post.sys.id} post={post} />
          ))}
        </BlogListBox>
      </BlogStyledFlex>
    </ContentContainer>
  )
}

export default BlogList
