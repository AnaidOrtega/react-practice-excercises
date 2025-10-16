import { useErrorBoundary } from 'react-error-boundary'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { useState } from 'react'

const ErrorSimulator = ({ noError }) => {
  const { showBoundary } = useErrorBoundary()
  const [users, setUsers] = useState(noError ? [] : {})

  const handleUnsuccessfulCall = async () => {
    try {
      const response = await fetch('http://localhost:3001/')

      if (!response.ok) {
        showBoundary({ message: `Response status: ${response.status}` })
      }

      const results = await response.json()
      setUsers(results)
    } catch (error) {
      showBoundary(error)
    }
  }

  return (
    <Card title="Error Simulator">
      <Button onClick={handleUnsuccessfulCall}>Call API!</Button>
      {users.map((item) => (
        <div>{item.name}</div>
      ))}
    </Card>
  )
}

export default ErrorSimulator
