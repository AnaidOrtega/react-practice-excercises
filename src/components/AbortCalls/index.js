import React from 'react'
import { Card } from '../common/Card'
import { Button } from '../common/Button'

const AbortCalls = () => {
  const controller = new AbortController()

  const handleApiCall = async () => {
    try {
      const response = await fetch('http://localhost:3001/', {
        signal: controller.signal,
      })
      const results = await response.json()

      console.log('results here: ', results)
    } catch (error) {
      console.log(error)
    }
  }

  const handleAbort = () => {
    controller.abort()
  }

  return (
    <Card title="Abort API calls">
      <Button onClick={handleApiCall}>Make API call!</Button>
      <Button onClick={handleAbort}>Abort API call!</Button>
    </Card>
  )
}

export default AbortCalls
