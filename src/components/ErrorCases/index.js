import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'

import { Card } from '../common/Card'
import CustomErrorBoundary from '../common/CustomErrorBoundary'
import ErrorSimulator from '../ErrorSimulator'
import { Button } from '../common/Button'

const ErrorCases = () => {
  const logError = (error, info) => {
    console.log('Error from logError: ', error, info)
  }

  const Fallback = ({ error, resetErrorBoundary }) => (
    <Card title="Something went wrong from react-error-boundary:">
      <pre style={{ color: 'red' }}>{error.message}</pre>
      <Button onClick={() => resetErrorBoundary()}>Reset</Button>
    </Card>
  )

  return (
    <Card title="Error Cases">
      <CustomErrorBoundary fallback={<p>Something went wrong</p>}>
        <ErrorSimulator />
      </CustomErrorBoundary>
      <ErrorBoundary
        onError={logError}
        onReset={(details) => {
          console.log(details)
        }}
        FallbackComponent={Fallback}
      >
        <ErrorSimulator />
      </ErrorBoundary>
      <ErrorBoundary FallbackComponent={Fallback}>
        <ErrorSimulator noError />
      </ErrorBoundary>
    </Card>
  )
}

export default ErrorCases
