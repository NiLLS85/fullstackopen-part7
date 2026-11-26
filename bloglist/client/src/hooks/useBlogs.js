import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import blogService from '../services/blogs'

const BLOGS_KEY = ['blogs']

export const useBlogs = () =>
  useQuery({
    queryKey: BLOGS_KEY,
    queryFn: blogService.getAll,
    refetchOnWindowFocus: false,
  })

// Mutaciones de la lista de blogs. Cada una actualiza la caché de React Query
// con la respuesta del servidor y vuelve a pedir los usuarios (cambia su número de blogs).
export const useBlogMutations = () => {
  const queryClient = useQueryClient()

  const replaceBlog = updated =>
    queryClient.setQueryData(BLOGS_KEY, (blogs = []) =>
      blogs.map(b => (b.id === updated.id ? updated : b))
    )

  const createMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: created => {
      queryClient.setQueryData(BLOGS_KEY, (blogs = []) => blogs.concat(created))
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const likeMutation = useMutation({
    mutationFn: blog =>
      blogService.update(blog.id, {
        title: blog.title,
        author: blog.author,
        url: blog.url,
        likes: blog.likes + 1,
      }),
    onSuccess: replaceBlog,
  })

  const removeMutation = useMutation({
    mutationFn: async blog => {
      await blogService.remove(blog.id)
      return blog
    },
    onSuccess: removed => {
      queryClient.setQueryData(BLOGS_KEY, (blogs = []) =>
        blogs.filter(b => b.id !== removed.id)
      )
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const commentMutation = useMutation({
    mutationFn: ({ blog, comment }) => blogService.addComment(blog.id, comment),
    onSuccess: replaceBlog,
  })

  return {
    createBlog: createMutation.mutateAsync,
    likeBlog: likeMutation.mutateAsync,
    removeBlog: removeMutation.mutateAsync,
    addComment: commentMutation.mutateAsync,
  }
}
