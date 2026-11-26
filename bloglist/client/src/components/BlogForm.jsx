import { Box, Button, Paper, TextField, Typography } from '@mui/material'

import { useField } from '../hooks/useField'

const BlogForm = ({ createBlog }) => {
  const { reset: resetTitle, ...title } = useField('text')
  const { reset: resetAuthor, ...author } = useField('text')
  const { reset: resetUrl, ...url } = useField('text')

  const addBlog = event => {
    event.preventDefault()
    createBlog({ title: title.value, author: author.value, url: url.value })
    resetTitle()
    resetAuthor()
    resetUrl()
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 500 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        create new
      </Typography>
      <Box component="form" onSubmit={addBlog}>
        <TextField label="title" fullWidth margin="normal" {...title} />
        <TextField label="author" fullWidth margin="normal" {...author} />
        <TextField label="url" fullWidth margin="normal" {...url} />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          create
        </Button>
      </Box>
    </Paper>
  )
}

export default BlogForm
