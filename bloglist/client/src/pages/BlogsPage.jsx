import { Typography } from '@mui/material'

import BlogList from '../components/BlogList'
import { useBlogs } from '../hooks/useBlogs'

const BlogsPage = () => {
  const { data: blogs, isPending, isError } = useBlogs()

  if (isPending) {
    return <Typography>loading blogs...</Typography>
  }
  if (isError) {
    return <Typography>blog service not available</Typography>
  }

  return <BlogList blogs={blogs} />
}

export default BlogsPage
