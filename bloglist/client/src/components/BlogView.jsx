import {
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  Link,
  Typography,
} from '@mui/material'

import Comments from './Comments'

const BlogView = ({ blog, user, onLike, onRemove, onComment }) => {
  // Si falta el usuario del blog, blog.user.name falla a propósito:
  // lo recoge el ErrorBoundary de App (ejercicio 7.8).
  const addedBy = blog.user.name
  const isCreator = user && blog.user.username === user.username

  return (
    <Card sx={{ maxWidth: 700 }}>
      <CardContent>
        <Typography variant="h5" component="h2">
          {blog.title}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          {blog.author}
        </Typography>
        <Typography>
          <Link href={blog.url}>{blog.url}</Link>
        </Typography>
        <Typography className="blog-likes" sx={{ mt: 1 }}>
          {blog.likes} likes
        </Typography>
        <Typography variant="body2" color="text.secondary">
          added by {addedBy}
        </Typography>
      </CardContent>
      {user && (
        <CardActions>
          <Button variant="contained" onClick={() => onLike(blog)}>
            like
          </Button>
          {isCreator && (
            <Button
              color="error"
              variant="outlined"
              onClick={() => onRemove(blog)}
            >
              remove
            </Button>
          )}
        </CardActions>
      )}
      <Divider />
      <CardContent>
        <Comments comments={blog.comments ?? []} onComment={onComment} />
      </CardContent>
    </Card>
  )
}

export default BlogView
