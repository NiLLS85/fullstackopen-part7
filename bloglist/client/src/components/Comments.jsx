import {
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material'

import { useField } from '../hooks/useField'

const Comments = ({ comments, onComment }) => {
  const { reset: resetComment, ...comment } = useField('text')

  const handleSubmit = async event => {
    event.preventDefault()
    const ok = await onComment(comment.value)
    if (ok) {
      resetComment()
    }
  }

  return (
    <div>
      <Typography variant="h6" component="h3">
        comments
      </Typography>
      {onComment && (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', gap: 1, alignItems: 'center', my: 1 }}
        >
          <TextField label="comment" size="small" {...comment} />
          <Button type="submit" variant="outlined">
            add comment
          </Button>
        </Box>
      )}
      {comments.length === 0 ? (
        <Typography color="text.secondary">no comments yet</Typography>
      ) : (
        <List dense>
          {comments.map((text, index) => (
            <ListItem key={index} disableGutters>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      )}
    </div>
  )
}

export default Comments
