import { useNavigate } from 'react-router-dom'

import BlogForm from '../components/BlogForm'
import { useNotify } from '../contexts/NotificationContext'
import { useBlogMutations } from '../hooks/useBlogs'

const CreateBlogPage = () => {
  const { createBlog } = useBlogMutations()
  const notify = useNotify()
  const navigate = useNavigate()

  const handleCreate = async newBlog => {
    try {
      const created = await createBlog(newBlog)
      notify(`a new blog ${created.title} by ${created.author} added`)
      navigate('/')
    } catch (error) {
      notify(error.response?.data?.error ?? 'could not add the blog', 'error')
    }
  }

  return <BlogForm createBlog={handleCreate} />
}

export default CreateBlogPage
