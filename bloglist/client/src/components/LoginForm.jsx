import { Box, Button, Paper, TextField, Typography } from '@mui/material'

import { useField } from '../hooks/useField'

const LoginForm = ({ onLogin }) => {
  const { reset: resetUsername, ...username } = useField('text')
  const { reset: resetPassword, ...password } = useField('password')

  const handleSubmit = async event => {
    event.preventDefault()
    const ok = await onLogin({
      username: username.value,
      password: password.value,
    })
    if (ok) {
      resetUsername()
    }
    resetPassword()
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 400 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        log in to application
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="username"
          autoComplete="username"
          fullWidth
          margin="normal"
          {...username}
        />
        <TextField
          label="password"
          autoComplete="current-password"
          fullWidth
          margin="normal"
          {...password}
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          login
        </Button>
      </Box>
    </Paper>
  )
}

export default LoginForm
