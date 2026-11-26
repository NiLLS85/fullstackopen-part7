import { Component } from 'react'
import { Alert, AlertTitle, Button } from '@mui/material'

// Los límites de error todavía tienen que ser componentes de clase (ejercicio 7.8)
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => this.setState({ error: null })}
            >
              try again
            </Button>
          }
        >
          <AlertTitle>Something went wrong</AlertTitle>
          This part of the page could not be shown. You can go back to the blog
          list from the menu.
        </Alert>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
