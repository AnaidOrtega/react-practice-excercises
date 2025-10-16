import React, { Component } from 'react'
import { Card } from '../Card'

class CustomErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error: error }
  }

  render() {
    if (this.state.error) {
      return (
        <Card title="Something went wrong from CustomErrorBoundary:">
          {this.state.error.message}
        </Card>
      )
    }

    return this.props.children
  }
}

export default CustomErrorBoundary
