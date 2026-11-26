import { Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'

import BlogView from '../components/BlogView'
import { useNotify } from '../contexts/NotificationContext'
import { useUser } from '../contexts/UserContext'
import { useBlogMutations, useBlogs } from '../hooks/useBlogs'

const errorMessage = (error, fallback) =>
  error.response?.data?.error ?? fallback

const BlogPage = () => {
  const { id } = useParams()
  const { data: blogs, isPending } = useBlogs()
  const { likeBlog, removeBlog, addComment } = useBlogMutations()
  const user = useUser()
  const notify = useNotify()
  const navigate = useNavigate()

  if (isPending) {
    return <Typography>loading blog...</Typography>
  }

  const blog = blogs?.find(b => b.id === id)
  if (!blog) {
    return <Typography>blog not found</Typography>
  }

  const handleLike = async blog => {
    try {
      await likeBlog(blog)
      notify(`you liked ${blog.title}`)
    } catch {
      notify(`could not like ${blog.title}`, 'error')
    }
  }

  const handleRemove = async blog => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      return
    }
    try {
      await removeBlog(blog)
      notify(`removed ${blog.title}`)
      navigate('/')
    } catch (error) {
      notify(errorMessage(error, `could not remove ${blog.title}`), 'error')
    }
  }

  const handleComment = async comment => {
    try {
      await addComment({ blog, comment })
      return true
    } catch (error) {
      notify(errorMessage(error, 'could not add the comment'), 'error')
      return false
    }
  }

  return (
    <BlogView
      blog={blog}
      user={user}
      onLike={handleLike}
      onRemove={handleRemove}
      onComment={handleComment}
    />
  )
}

export default BlogPage
