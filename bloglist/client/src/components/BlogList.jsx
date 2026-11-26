import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const byLikes = (a, b) => b.likes - a.likes

const BlogList = ({ blogs }) => (
  <div>
    <Typography variant="h4" component="h2" gutterBottom>
      blogs
    </Typography>
    {blogs.length === 0 ? (
      <Typography color="text.secondary">no blogs yet</Typography>
    ) : (
      <Paper>
        <List disablePadding>
          {blogs.toSorted(byLikes).map((blog, index) => (
            <Fragment key={blog.id}>
              {index > 0 && <Divider component="li" />}
              <ListItem className="blog">
                <ListItemText
                  primary={<Link to={`/blogs/${blog.id}`}>{blog.title}</Link>}
                  secondary={`${blog.author} · ${blog.likes} likes`}
                />
              </ListItem>
            </Fragment>
          ))}
        </List>
      </Paper>
    )}
  </div>
)

export default BlogList
