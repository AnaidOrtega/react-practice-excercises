import React, { useState } from 'react'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

const Counter = () => {
  const [count, setCount] = useState(0)

  return (
    <Card title="Basic Counter">
      <div className="alert alert-dark">
        <p data-testid="count-value">Count: {count}</p>
      </div>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
      <Button onClick={() => setCount(count - 1)}>Decrement</Button>
    </Card>
  )
}

export default Counter
