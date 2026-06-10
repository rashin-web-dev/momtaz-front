'use client'
import React from "react"

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      error: null,
      errorMessage: null
    }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorMessage: errorInfo
    })

    console.error(error)
  }

  render() {
    if (this.state.error) {
      return <div>Something went wrong. Please try again later.</div>
    }

    return this.props.children
  }
}

export default ErrorBoundary
