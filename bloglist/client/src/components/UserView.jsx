import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

const UserView = ({ user }) => (
  <div>
    <Typography variant="h4" component="h2" gutterBottom>
      {user.name}
    </Typography>
    <Typography variant="h6" component="h3">
      added blogs
    </Typography>
    {user.blogs.length === 0 ? (
      <Typography color="text.secondary">no blogs yet</Typography>
    ) : (
      <Paper sx={{ maxWidth: 600 }}>
        <List>
          {user.blogs.map(blog => (
            <ListItem key={blog.id}>
              <ListItemText
                primary={<Link to={`/blogs/${blog.id}`}>{blog.title}</Link>}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    )}
  </div>
)

export default UserView
